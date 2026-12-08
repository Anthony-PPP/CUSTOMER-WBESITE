CREATE TABLE IF NOT EXISTS customers (
  customer_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (customer_id),
  UNIQUE KEY uq_customers_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS inquiries (
  inquiry_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_id BIGINT UNSIGNED NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (inquiry_id),
  KEY ix_inquiries_customer_created (customer_id, created_at),
  CONSTRAINT fk_inquiries_customer
    FOREIGN KEY (customer_id) REFERENCES customers (customer_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS quote_requests (
  quote_request_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_id BIGINT UNSIGNED NOT NULL,
  category VARCHAR(80) NOT NULL,
  service VARCHAR(80) NOT NULL,
  custom_service VARCHAR(180) NULL,
  unit_number VARCHAR(100) NULL,
  street_name VARCHAR(255) NOT NULL,
  barangay VARCHAR(120) NOT NULL,
  municipality VARCHAR(120) NOT NULL,
  province VARCHAR(120) NOT NULL,
  postal_code VARCHAR(20) NULL,
  description TEXT NOT NULL,
  image_filename VARCHAR(41) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (quote_request_id),
  KEY ix_quote_requests_customer_created (customer_id, created_at),
  CONSTRAINT fk_quote_requests_customer
    FOREIGN KEY (customer_id) REFERENCES customers (customer_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS customer_inquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_name VARCHAR(120) NOT NULL,
  contact VARCHAR(120) NOT NULL DEFAULT '',
  customer_email VARCHAR(254) NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  inquiry_type ENUM('inquiry', 'quotation') NOT NULL DEFAULT 'inquiry',
  status ENUM('New', 'Contacted', 'Quoted', 'Completed') NOT NULL DEFAULT 'New',
  service_category VARCHAR(100) NULL,
  specific_service VARCHAR(180) NULL,
  custom_service VARCHAR(180) NULL,
  unit_number VARCHAR(100) NULL,
  street_name VARCHAR(255) NULL,
  barangay VARCHAR(120) NULL,
  municipality VARCHAR(120) NULL,
  province VARCHAR(120) NULL,
  postal_code VARCHAR(20) NULL,
  quote_image LONGBLOB NULL,
  quote_image_mime_type VARCHAR(30) NULL,
  notes TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NULL,
  updated_by_user_id BIGINT UNSIGNED NULL,
  PRIMARY KEY (id),
  KEY idx_inquiries_status_created (status, created_at),
  CONSTRAINT fk_inquiries_updated_by
    FOREIGN KEY (updated_by_user_id) REFERENCES app_users (id)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
