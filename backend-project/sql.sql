-- ==========================================
-- VEHICLE RESERVATION & RENTAL SYSTEM (VRS)
-- ==========================================

CREATE DATABASE IF NOT EXISTS vrs;
USE vrs;

-- ==========================
-- USERS TABLE
-- ==========================
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('Admin','Staff') NOT NULL DEFAULT 'Staff',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- CUSTOMERS TABLE
-- ==========================
CREATE TABLE customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(150) NOT NULL,
    nationalid VARCHAR(50) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) UNIQUE,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- VEHICLES TABLE
-- ==========================
CREATE TABLE vehicles (
    vehicle_id INT AUTO_INCREMENT PRIMARY KEY,
    platenumber VARCHAR(20) NOT NULL UNIQUE,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    year YEAR NOT NULL,
    vehicletype VARCHAR(100) NOT NULL,
    purchase_price DECIMAL(12,2) NOT NULL,
    status ENUM('Available','Reserved','Rented','Maintenance')
           DEFAULT 'Available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- RESERVATIONS TABLE
-- ==========================
CREATE TABLE reservations (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    vehicle_id INT NOT NULL,
    reservation_date DATE NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reservation_status ENUM('Pending','Approved','Cancelled','Completed')
                       DEFAULT 'Pending',

    created_by INT,

    FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
        ON DELETE CASCADE,

    FOREIGN KEY (vehicle_id)
        REFERENCES vehicles(vehicle_id)
        ON DELETE CASCADE,

    FOREIGN KEY (created_by)
        REFERENCES users(user_id)
        ON DELETE SET NULL
);

-- ==========================
-- RENTALS TABLE
-- ==========================
CREATE TABLE rentals (
    rental_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    vehicle_id INT NOT NULL,
    rental_date DATE NOT NULL,
    return_date DATE,
    rental_fee DECIMAL(12,2) NOT NULL,
    rental_status ENUM('Active','Returned','Overdue')
                  DEFAULT 'Active',

    processed_by INT,

    FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
        ON DELETE CASCADE,

    FOREIGN KEY (vehicle_id)
        REFERENCES vehicles(vehicle_id)
        ON DELETE CASCADE,

    FOREIGN KEY (processed_by)
        REFERENCES users(user_id)
        ON DELETE SET NULL
);

-- ==========================
-- SAMPLE ADMIN ACCOUNT
-- ==========================
INSERT INTO users (username, password, role)
VALUES ('admin', 'admin123', 'Admin');

-- ==========================
-- SAMPLE CUSTOMER
-- ==========================
INSERT INTO customers
(fullname, nationalid, phone, email, address)
VALUES
('John Doe', '1199988877776666', '0788123456',
 'john@example.com', 'Kigali');

-- ==========================
-- SAMPLE VEHICLE
-- ==========================
INSERT INTO vehicles
(platenumber, brand, model, year, vehicletype,
 purchase_price, status)
VALUES
('RAB123A', 'Toyota', 'Corolla', 2022,
 'Sedan', 25000000, 'Available');