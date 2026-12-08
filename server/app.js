import express from "express";
import multer from "multer";
import { getImageMimeType, validateInquiry, validateQuoteRequest, ValidationError } from "./validation.js";

const asyncRoute = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

async function saveSubmission(pool, insertStatement, insertValues) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [settings] = await connection.execute(
      `SELECT setting_key, setting_value
       FROM app_settings
       WHERE setting_key IN ('idb_migration_v1', 'state_revision')
       FOR UPDATE`,
    );
    if (!settings.some((setting) => setting.setting_key === "idb_migration_v1" && setting.setting_value === "complete")) {
      const error = new Error("The management app must finish its database import before accepting submissions.");
      error.statusCode = 503;
      throw error;
    }

    const [submissionResult] = await connection.execute(insertStatement, insertValues);
    await connection.execute(
      `INSERT INTO app_settings (setting_key, setting_value)
       VALUES ('state_revision', '1')
       ON DUPLICATE KEY UPDATE
         setting_value = CAST(CAST(setting_value AS UNSIGNED) + 1 AS CHAR)`,
    );
    await connection.commit();
    return submissionResult.insertId;
  } catch (error) {
    try {
      await connection.rollback();
    } catch (rollbackError) {
      console.error("Could not roll back a submission transaction", rollbackError.code || rollbackError.name);
    }
    throw error;
  } finally {
    connection.release();
  }
}

export function createApp({ pool }) {
  const app = express();
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 20, fieldSize: 10 * 1024 },
  });

  app.use(express.json({ limit: "32kb" }));

  app.post("/api/inquiries", asyncRoute(async (req, res) => {
    const inquiry = validateInquiry(req.body);
    const id = await saveSubmission(
      pool,
      `INSERT INTO customer_inquiries
       (customer_name, contact, customer_email, subject, message, inquiry_type, status, notes)
       VALUES (?, ?, ?, ?, ?, 'inquiry', 'New', '')`,
      [
        inquiry.customer.fullName,
        inquiry.customer.phone,
        inquiry.customer.email,
        inquiry.subject,
        inquiry.message,
      ],
    );
    res.status(201).json({ id });
  }));

  app.post("/api/quote-requests", upload.single("photo"), asyncRoute(async (req, res) => {
    const quote = validateQuoteRequest(req.body);
    const photoMimeType = req.file ? getImageMimeType(req.file.buffer) : null;
    const id = await saveSubmission(
      pool,
      `INSERT INTO customer_inquiries (
        customer_name, contact, customer_email, subject, message, inquiry_type, status, notes,
        service_category, specific_service, custom_service, unit_number, street_name, barangay,
        municipality, province, postal_code, quote_image, quote_image_mime_type
      ) VALUES (?, ?, ?, ?, ?, 'quotation', 'New', '', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        quote.customer.fullName,
        quote.customer.phone,
        quote.customer.email,
        `Quote request: ${quote.serviceLabel}`,
        quote.description,
        quote.categoryLabel,
        quote.serviceLabel,
        quote.customService,
        quote.unitNumber,
        quote.streetName,
        quote.barangay,
        quote.municipality,
        quote.province,
        quote.postalCode,
        req.file?.buffer ?? null,
        photoMimeType,
      ],
    );
    res.status(201).json({ id });
  }));

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error instanceof ValidationError) {
      return res.status(error.statusCode).json({ error: error.message });
    }
    if (error instanceof multer.MulterError) {
      const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
      const message = error.code === "LIMIT_FILE_SIZE"
        ? "The image must be 5 MB or smaller."
        : "The uploaded form is invalid.";
      return res.status(status).json({ error: message });
    }
    if (error.status === 400 || error.status === 413) {
      return res.status(error.status).json({ error: "The submitted form is invalid or too large." });
    }
    if (error.statusCode === 503) {
      return res.status(503).json({ error: error.message });
    }
    console.error("Submission API failed", error.code || error.name || "UnknownError");
    return res.status(500).json({ error: "We could not save your submission. Please try again later." });
  });

  return app;
}
