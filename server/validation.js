import { CATEGORIES, SERVICES } from "../src/data/services.js";
import { isEmail, isPhone } from "../src/utils/validate.js";

export class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
    this.statusCode = 400;
  }
}

function requireObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ValidationError("A valid form submission is required.");
  }
}

function readText(data, key, { required = false, max = 255 } = {}) {
  const value = data[key];
  if (value === undefined && !required) return "";
  if (typeof value !== "string") {
    throw new ValidationError(`The ${key} field must be text.`);
  }

  const trimmed = value.trim();
  if (required && !trimmed) {
    throw new ValidationError(`Please provide ${key}.`);
  }
  if (trimmed.length > max) {
    throw new ValidationError(`The ${key} field is too long.`);
  }
  return trimmed;
}

function readCustomer(data) {
  const fullName = readText(data, "name", { required: true, max: 120 });
  const email = readText(data, "email", { required: true, max: 254 }).toLowerCase();
  const phone = readText(data, "phone", { required: true, max: 32 });

  if (!isEmail(email)) throw new ValidationError("Please provide a valid email address.");
  if (!isPhone(phone)) throw new ValidationError("Please provide a valid contact number.");
  return { fullName, email, phone };
}

export function validateInquiry(input) {
  requireObject(input);
  const customer = readCustomer(input);
  const subject = readText(input, "subject", { required: true, max: 200 });
  const message = readText(input, "message", { required: true, max: 5000 });
  return { customer, subject, message };
}

export function validateQuoteRequest(input) {
  requireObject(input);
  const customer = readCustomer(input);
  const category = readText(input, "category", { required: true, max: 80 });
  const service = readText(input, "service", { required: true, max: 80 });
  const customService = readText(input, "customService", { max: 180 });
  const unitNumber = readText(input, "unitNumber", { max: 100 });
  const streetName = readText(input, "streetName", { required: true, max: 255 });
  const barangay = readText(input, "barangay", { required: true, max: 120 });
  const municipality = readText(input, "municipality", { required: true, max: 120 });
  const province = readText(input, "province", { required: true, max: 120 });
  const postalCode = readText(input, "postalCode", { max: 20 });
  const description = readText(input, "description", { required: true, max: 5000 });

  if (!CATEGORIES.some((item) => item.id === category)) {
    throw new ValidationError("Please select a valid service category.");
  }
  if (service === "other") {
    if (!customService) throw new ValidationError("Please specify the service you need.");
  } else {
    const selectedService = SERVICES.find((item) => item.id === service);
    if (!selectedService || selectedService.category !== category) {
      throw new ValidationError("Please select a valid service for the selected category.");
    }
  }

  const categoryLabel = CATEGORIES.find((item) => item.id === category).label;
  const serviceLabel = service === "other"
    ? customService
    : SERVICES.find((item) => item.id === service).name;

  return {
    customer,
    category,
    categoryLabel,
    service,
    serviceLabel,
    customService: service === "other" ? customService : null,
    unitNumber: unitNumber || null,
    streetName,
    barangay,
    municipality,
    province,
    postalCode: postalCode || null,
    description,
  };
}

export function getImageMimeType(buffer) {
  if (!Buffer.isBuffer(buffer)) {
    throw new ValidationError("The uploaded image is invalid.");
  }
  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return "image/png";
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "image/webp";
  }
  throw new ValidationError("The uploaded file must be a valid JPG, PNG, or WEBP image.");
}
