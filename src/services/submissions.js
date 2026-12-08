const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL || "").replace(/\/+$/, "");

const QUOTE_FIELDS = [
  "name",
  "email",
  "phone",
  "category",
  "service",
  "customService",
  "unitNumber",
  "streetName",
  "barangay",
  "municipality",
  "province",
  "postalCode",
  "description",
];

async function readResponse(response) {
  let result;
  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (response.status !== 201) {
    throw new Error(result?.error || `The management API returned HTTP ${response.status}; expected HTTP 201.`);
  }
  if (!result || result.id === undefined || result.id === null) {
    throw new Error("The management API returned an invalid success response. It must include an id.");
  }
  return result;
}

async function post(path, options) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/${path}`, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Could not reach the management API. Check its URL and confirm it provides the required submission endpoints.");
    }
    throw error;
  }
  return readResponse(response);
}

export async function runWithSubmissionLock(lock, submit) {
  if (lock.current) return false;
  lock.current = true;
  try {
    await submit();
    return true;
  } finally {
    lock.current = false;
  }
}

export function submitQuoteRequest(data) {
  const body = new FormData();
  QUOTE_FIELDS.forEach((key) => body.append(key, data[key] ?? ""));
  if (data.photo) body.append("photo", data.photo);

  return post("quote-requests", {
    method: "POST",
    body,
  });
}

export function submitInquiry(data) {
  const body = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    subject: data.subject,
    message: data.message,
  };

  return post("inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
