CREATE DATABASE IF NOT EXISTS coffee_db;
USE coffee_db;



CREATE TABLE IF NOT EXISTS customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    mobile VARCHAR(15) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


INSERT IGNORE INTO customers (first_name, last_name, mobile) VALUES 
('John', 'Doe', '077 123 4567'),
('Jane', 'Doe', '071 545 4544'),
('Bob', 'Smith', '075 321 7654');




CREATE DATABASE IF NOT EXISTS coffee_db;
USE coffee_db;

CREATE TABLE IF NOT EXISTS products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(50) NOT NULL UNIQUE,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(50) 
);


INSERT IGNORE INTO products (product_name, price, category) VALUES 
('Espresso', 900.00, 'Coffee'),
('Latte', 850.00, 'Coffee'),
('Cappuccino', 800.00, 'Coffee'),
('Tea Bun',80.00, 'Pastry'),
('Chocolate Muffin', 150.00, 'Pastry')
ON DUPLICATE KEY UPDATE 
    price = VALUES(price),
    category = VALUES(category);



CREATE DATABASE IF NOT EXISTS coffee_db;
USE coffee_db;

CREATE TABLE IF NOT EXISTS orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL, 
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('Order Placed', 'Preparing', 'Ready', 'Completed', 'Cancelled') DEFAULT 'Order Placed',
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
);


INSERT IGNORE INTO orders (order_id, customer_id, total_amount, status, order_date) VALUES
(1001, 1, 1750.00, 'Completed', NOW() - INTERVAL 2 HOUR),
(1002, 1, 880.00, 'Ready', NOW() - INTERVAL 30 MINUTE),
(1003, 2, 900.00, 'Preparing', NOW() - INTERVAL 15 MINUTE),
(1004, 3, 1750.00, 'New', NOW());

CREATE TABLE IF NOT EXISTS order_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    product_name VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);


INSERT IGNORE INTO order_items (order_id, product_id, product_name, quantity, unit_price) VALUES
(1001, 1, 'Espresso', 1, 900.00),
(1001, 2, 'Latte', 1, 850.00),
(1002, 3, 'Cappuccino', 1, 800.00),
(1002, 4, 'Tea Bun', 1, 80.00),
(1003, 1, 'Espresso', 1, 900.00),
(1004, 3, 'Cappuccino', 2, 800.00),
(1004, 5, 'Chocolate Muffin', 1, 150.00);