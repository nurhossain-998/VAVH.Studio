-- VAVH.Studio Database Schema
SET FOREIGN_KEY_CHECKS=0;
CREATE DATABASE IF NOT EXISTS vavh_studio;
USE vavh_studio;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  avatar VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2) DEFAULT NULL,
  category_id INT,
  image VARCHAR(255),
  images JSON,
  stock INT DEFAULT 0,
  is_featured TINYINT(1) DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  rating DECIMAL(3,2) DEFAULT 0,
  review_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT,
  short_description VARCHAR(500),
  price_from DECIMAL(10,2),
  price_to DECIMAL(10,2),
  image VARCHAR(255),
  icon VARCHAR(100),
  features JSON,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  status ENUM('pending','confirmed','processing','shipped','delivered','cancelled') DEFAULT 'pending',
  payment_method ENUM('cod','online') DEFAULT 'cod',
  payment_status ENUM('pending','paid','failed') DEFAULT 'pending',
  subtotal DECIMAL(10,2) NOT NULL,
  discount DECIMAL(10,2) DEFAULT 0,
  shipping DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  shipping_address JSON,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT,
  product_name VARCHAR(200) NOT NULL,
  product_image VARCHAR(255),
  price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- Wishlist table
CREATE TABLE IF NOT EXISTS wishlists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_wishlist (user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  product_id INT,
  rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title VARCHAR(200),
  comment TEXT,
  is_approved TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role VARCHAR(100),
  avatar VARCHAR(255),
  rating INT DEFAULT 5,
  comment TEXT NOT NULL,
  is_approved TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed categories
INSERT IGNORE INTO categories (name, slug, description, image) VALUES
('Mirrors', 'mirrors', 'Handcrafted decorative mirrors for every space', 'mirror.jpg'),
('Wooden Furniture', 'wooden-furniture', 'Premium solid wood furniture pieces', 'furniture.jpg'),
('3D Planters', '3d-planters', 'Modern geometric 3D printed planters', '3d-planters.jpg'),
('Planter Pots', 'planter-pots', 'Artisan ceramic and terracotta planter pots', 'planter-pots.jpg');

-- Seed products
INSERT IGNORE INTO products (name, slug, description, price, original_price, category_id, image, stock, is_featured, rating, review_count) VALUES
('Arched Brass Mirror', 'arched-brass-mirror', 'Elegant arch-shaped mirror with antique brass frame. Perfect for entryways and living rooms.', 8500.00, 10000.00, 1, 'mirror1.jpg', 15, 1, 4.8, 24),
('Hexagon Wall Mirror Set', 'hexagon-wall-mirror-set', 'Set of 3 hexagonal mirrors creating a stunning geometric wall display.', 6200.00, 7500.00, 1, 'mirror2.jpg', 20, 1, 4.6, 18),
('Round Rattan Mirror', 'round-rattan-mirror', 'Boho-chic round mirror with natural rattan weave border.', 4800.00, NULL, 1, 'mirror3.jpg', 12, 0, 4.7, 31),
('Solid Teak Coffee Table', 'solid-teak-coffee-table', 'Handcrafted solid teak wood coffee table with natural finish. Timeless design for modern homes.', 24500.00, 28000.00, 2, 'table1.jpg', 8, 1, 4.9, 42),
('Floating Shelf Set', 'floating-shelf-set', 'Set of 3 solid wood floating shelves with invisible brackets. Modern and functional.', 7800.00, NULL, 2, 'shelf1.jpg', 25, 0, 4.5, 15),
('Minimalist Side Table', 'minimalist-side-table', 'Scandinavian-inspired solid oak side table with clean geometric lines.', 12500.00, 15000.00, 2, 'table2.jpg', 10, 1, 4.7, 28),
('Geometric Diamond Planter', 'geometric-diamond-planter', 'Modern 3D diamond-shaped geometric planter. Perfect for succulents and small plants.', 1800.00, 2200.00, 3, 'planter3d1.jpg', 50, 1, 4.6, 67),
('Hexagonal Tower Planter', 'hexagonal-tower-planter', 'Tall hexagonal 3D printed planter for statement plants. UV-resistant material.', 2400.00, NULL, 3, 'planter3d2.jpg', 35, 0, 4.4, 22),
('Pyramid Succulent Set', 'pyramid-succulent-set', 'Set of 4 pyramid-shaped mini planters. Perfect desktop or windowsill display.', 2800.00, 3500.00, 3, 'planter3d3.jpg', 40, 1, 4.8, 89),
('Terracotta Textured Pot', 'terracotta-textured-pot', 'Handmade terracotta pot with organic textured surface. Each piece is unique.', 1200.00, NULL, 4, 'pot1.jpg', 60, 0, 4.7, 45),
('Cement Matte Pot', 'cement-matte-pot', 'Sleek cement-finish ceramic pot. Minimalist design for modern interiors.', 1500.00, 1800.00, 4, 'pot2.jpg', 45, 1, 4.5, 33),
('Woven Rattan Pot Basket', 'woven-rattan-pot-basket', 'Natural rattan woven basket pot cover. Eco-friendly and beautiful.', 950.00, NULL, 4, 'pot3.jpg', 80, 0, 4.6, 28);

-- Seed services
INSERT IGNORE INTO services (title, slug, description, short_description, price_from, price_to, icon, features) VALUES
('Architecture Design', 'architecture-design', 'Complete architectural design solutions for residential and commercial projects. From concept to construction drawings, we bring your vision to life with innovative design and sustainable practices.', 'Full architectural design from concept to construction documents.', 50000.00, 500000.00, 'building', '["Initial consultation & site analysis","Conceptual design & 3D visualization","Construction drawings & documentation","Material & finish specification","Project management support","Post-completion walkthrough"]'),
('Home Redesign', 'home-redesign', 'Transform your living spaces with our comprehensive interior redesign services. We create personalized, functional spaces that reflect your lifestyle and aesthetic preferences.', 'Complete interior transformation tailored to your lifestyle.', 25000.00, 200000.00, 'home', '["Space planning & layout optimization","Color palette & material selection","Furniture sourcing & placement","Lighting design","Decor & styling","Before & after presentation"]');

-- Seed testimonials
INSERT IGNORE INTO testimonials (name, role, avatar, rating, comment) VALUES
('Nadia Rahman', 'Homeowner, Gulshan', NULL, 5, 'VAVH.Studio completely transformed our living room. The attention to detail and the quality of the products exceeded all our expectations. Truly a premium experience.'),
('Arif Hossain', 'Interior Enthusiast, Dhanmondi', NULL, 5, 'The 3D planters I ordered are absolutely stunning. The geometric design adds such a modern touch to my workspace. Fast delivery and excellent packaging too!'),
('Samira Islam', 'Architect, Banani', NULL, 5, 'As an architect myself, I have high standards. VAVH.Studio''s design services are world-class. Their team understood our vision instantly and delivered beyond expectations.'),
('Tanvir Ahmed', 'Business Owner, Uttara', NULL, 4, 'Ordered the teak coffee table and it''s a masterpiece. Solid craftsmanship, beautiful finish. My entire family loves it. Will definitely order more pieces.'),
('Fariha Chowdhury', 'Interior Designer, Mirpur', NULL, 5, 'I recommend VAVH.Studio to all my clients. The product quality is unmatched in Dhaka, and their customer service is exceptional. A true luxury brand.');

-- Create admin user (password: admin123)
INSERT IGNORE INTO users (name, email, password, role) VALUES
('Admin', 'admin@vavh.studio', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

SET FOREIGN_KEY_CHECKS=1;
