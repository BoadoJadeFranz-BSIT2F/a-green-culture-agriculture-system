-- A Green Culture: non-destructive initial schema for MySQL 8.0.

CREATE DATABASE IF NOT EXISTS a_green_culture_db CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;

USE a_green_culture_db;

CREATE TABLE IF NOT EXISTS users (
  userId INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  contactNumber VARCHAR(15) NOT NULL,
  userRole VARCHAR(20) NOT NULL DEFAULT 'consumer' CHECK (userRole IN ('consumer','farmer','admin'))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS farms (
  farmId INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  farmName VARCHAR(100) NOT NULL,
  farmLocation VARCHAR(255) NOT NULL,
  farmDescription TEXT NULL,
  FOREIGN KEY (userId) REFERENCES users (userId) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
  productId INT AUTO_INCREMENT PRIMARY KEY,
  farmId INT NOT NULL,
  productName VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
  description TEXT NULL,
  FOREIGN KEY (farmId) REFERENCES farms (farmId) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS inventories (
  inventoryId INT AUTO_INCREMENT PRIMARY KEY,
  productId INT NOT NULL UNIQUE,
  stockQuantity INT NOT NULL DEFAULT 0 CHECK (stockQuantity >= 0),
  lastUpdated DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (productId) REFERENCES products (productId) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS orders (
  orderId INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  orderDate DATE NOT NULL,
  totalAmount DECIMAL(10,2) NOT NULL DEFAULT 0 CHECK (totalAmount >= 0),
  orderStatus VARCHAR(20) NOT NULL DEFAULT 'pending',
  FOREIGN KEY (userId) REFERENCES users (userId) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_details (
  orderDetailId INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL,
  productId INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  subtotal DECIMAL(10,2) NOT NULL CHECK (subtotal >= 0),
  FOREIGN KEY (orderId) REFERENCES orders (orderId) ON DELETE RESTRICT,
  FOREIGN KEY (productId) REFERENCES products (productId) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payments (
  paymentId INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL UNIQUE,
  paymentMethod VARCHAR(50) NOT NULL,
  paymentStatus VARCHAR(20) NOT NULL,
  paymentDate DATE NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
  FOREIGN KEY (orderId) REFERENCES orders (orderId) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS deliveries (
  deliveryId INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL UNIQUE,
  trackingNumber VARCHAR(50) NULL UNIQUE,
  deliveryAddress VARCHAR(255) NOT NULL,
  deliveryStatus VARCHAR(20) NOT NULL,
  estimatedDeliveryDate DATE NULL,
  FOREIGN KEY (orderId) REFERENCES orders (orderId) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS yield_records (
  yieldId INT AUTO_INCREMENT PRIMARY KEY,
  farmId INT NOT NULL,
  productId INT NOT NULL,
  harvestDate DATE NOT NULL,
  yieldQuantity INT NOT NULL CHECK (yieldQuantity >= 0),
  yieldStatus VARCHAR(20) NOT NULL,
  FOREIGN KEY (farmId) REFERENCES farms (farmId) ON DELETE RESTRICT,
  FOREIGN KEY (productId) REFERENCES products (productId) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- V5 optional fictitious payment preferences (no financial credentials).
CREATE TABLE IF NOT EXISTS demo_payment_preferences (userId INT PRIMARY KEY, bankProvider VARCHAR(40) NULL, walletProvider VARCHAR(40) NULL, CONSTRAINT fk_demo_payment_user FOREIGN KEY (userId) REFERENCES users(userId) ON DELETE CASCADE, CHECK (bankProvider IS NULL OR bankProvider IN ('Demo Rural Bank','Demo Community Bank')), CHECK (walletProvider IS NULL OR walletProvider IN ('Demo Green Wallet','Demo Farm Wallet'))) ENGINE=InnoDB;
