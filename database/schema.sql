-- ==========================================
-- Shopter Database Schema
-- ==========================================
-- รัน: mysql -u root -p < database/schema.sql

CREATE DATABASE IF NOT EXISTS shopter_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE shopter_db;

-- ==========================================
-- Users Table
-- ==========================================
CREATE TABLE IF NOT EXISTS users (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(100)  NOT NULL,
  email        VARCHAR(255)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Products Table
-- ==========================================
CREATE TABLE IF NOT EXISTS products (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255)      NOT NULL,
  category    VARCHAR(100)      NOT NULL,
  price       DECIMAL(10, 2)    NOT NULL,
  description TEXT,
  badge       VARCHAR(50)       NULL,
  created_at  TIMESTAMP         NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Product Images Table
-- ==========================================
CREATE TABLE IF NOT EXISTS product_images (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  product_id  INT  NOT NULL,
  url         TEXT NOT NULL,
  sort_order  INT  NOT NULL DEFAULT 0,
  CONSTRAINT fk_images_product FOREIGN KEY (product_id)
    REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Product Options Table (Size / Color ฯลฯ)
-- ==========================================
CREATE TABLE IF NOT EXISTS product_options (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  product_id   INT          NOT NULL,
  option_value VARCHAR(100) NOT NULL,
  sort_order   INT          NOT NULL DEFAULT 0,
  CONSTRAINT fk_options_product FOREIGN KEY (product_id)
    REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ==========================================
-- Indexes
-- ==========================================
CREATE INDEX idx_products_category   ON products(category);
CREATE INDEX idx_products_created_at ON products(created_at);
CREATE INDEX idx_images_product_id   ON product_images(product_id);
CREATE INDEX idx_options_product_id  ON product_options(product_id);

SELECT 'Schema created successfully ✅' AS status;
