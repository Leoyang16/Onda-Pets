CREATE DATABASE IF NOT EXISTS onda_pets CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE onda_pets;
CREATE TABLE IF NOT EXISTS usuarios (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(150) NOT NULL, email VARCHAR(190) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL, role VARCHAR(20) NOT NULL DEFAULT 'cliente');
CREATE TABLE IF NOT EXISTS mascotas (id INT AUTO_INCREMENT PRIMARY KEY, usuario_id INT NOT NULL, datos MEDIUMTEXT NOT NULL, FOREIGN KEY(usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS productos (id INT PRIMARY KEY, categoria VARCHAR(80), nombre VARCHAR(150), descripcion VARCHAR(255), precio DECIMAL(10,2) NOT NULL);
INSERT IGNORE INTO productos VALUES (0,'Alimentación','Alimento para perro adulto','Pollo y arroz · Bolsa de 3 kg',490.00),(1,'Higiene','Champú de cuidado suave','Para perros · Botella de 250 ml',245.00),(2,'Juguetes','Cuerda de algodón','Para perros · Tamaño mediano',175.00),(3,'Accesorios','Cama de descanso','Perros y gatos · 60 × 45 cm',780.00);
CREATE TABLE IF NOT EXISTS pedidos (id VARCHAR(50) PRIMARY KEY, usuario_id INT NULL, fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP, cliente TEXT NOT NULL, total DECIMAL(10,2) NOT NULL, FOREIGN KEY(usuario_id) REFERENCES usuarios(id));
CREATE TABLE IF NOT EXISTS detalle_pedido (pedido_id VARCHAR(50), producto_id INT, cantidad INT NOT NULL, precio DECIMAL(10,2) NOT NULL, PRIMARY KEY(pedido_id,producto_id), FOREIGN KEY(pedido_id) REFERENCES pedidos(id), FOREIGN KEY(producto_id) REFERENCES productos(id));
CREATE TABLE IF NOT EXISTS solicitudes (id INT AUTO_INCREMENT PRIMARY KEY, datos TEXT NOT NULL, fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
INSERT IGNORE INTO usuarios(name,email,password,role) VALUES ('Cliente de prueba','demo@ondapets.com','$2y$12$ddJHxfSA9eeTGO5MFRt16OQq2j3WU7gBdLqQ11dmC558tqF555Eze','cliente');
INSERT IGNORE INTO usuarios(name,email,password,role) VALUES ('Dra. Sofía Ruiz','admin@ondapets.com','$2y$12$ddJHxfSA9eeTGO5MFRt16OQq2j3WU7gBdLqQ11dmC558tqF555Eze','admin');
CREATE TABLE IF NOT EXISTS inventario (id INT AUTO_INCREMENT PRIMARY KEY, sku VARCHAR(30) UNIQUE NOT NULL, nombre VARCHAR(150) NOT NULL, categoria VARCHAR(80) NOT NULL, cantidad INT NOT NULL DEFAULT 0, umbral_bajo INT NOT NULL DEFAULT 5, caducidad DATE NULL);
INSERT IGNORE INTO inventario(sku,nombre,categoria,cantidad,umbral_bajo,caducidad) VALUES
('MED-001','Amoxicilina 250mg','Medicamentos',48,10,'2027-06-15'),
('MED-002','Meloxicam 1.5mg/mL','Medicamentos',12,10,'2027-03-20'),
('MED-003','Metronidazol 500mg','Medicamentos',3,10,'2027-01-10'),
('VAC-001','Vacuna Polivalente DHPPI','Vacunas',22,8,'2027-02-28'),
('VAC-002','Vacuna Antirrábica','Vacunas',0,8,'2026-12-31'),
('VAC-003','Vacuna KC (Tos de perreras)','Vacunas',15,8,'2027-05-15'),
('INS-001','Jeringas 3mL estériles (caja)','Insumos',6,5,NULL),
('INS-002','Guantes de nitrilo M (caja)','Insumos',2,5,NULL),
('INS-003','Gasas estériles (paquete)','Insumos',0,5,NULL),
('ALI-001','Dieta renal canina 3kg','Nutrición clínica',9,4,'2027-08-01'),
('ALI-002','Dieta hepática felina 1.5kg','Nutrición clínica',7,4,'2027-07-20'),
('INS-004','Suturas absorbibles 3-0','Insumos',18,5,NULL);
CREATE TABLE IF NOT EXISTS expedientes (id INT AUTO_INCREMENT PRIMARY KEY, mascota VARCHAR(120) NOT NULL, especie VARCHAR(40) NOT NULL, raza VARCHAR(80), dueno VARCHAR(150) NOT NULL, ultima_consulta DATE, motivo VARCHAR(255), notas TEXT);
