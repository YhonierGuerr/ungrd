CREATE DATABASE IF NOT EXISTS ventasdb;
USE ventasdb;

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(120) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    producto VARCHAR(120) NOT NULL,
    cantidad INT NOT NULL CHECK (cantidad > 0),
    fecha DATE NOT NULL,
    CONSTRAINT fk_cliente
        FOREIGN KEY (cliente_id)
        REFERENCES clientes(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

INSERT INTO clientes(nombre, correo, telefono) VALUES
('Juan Pérez','juanp@mail.com','3001234567'),
('Ana Gómez','ana@mail.com','3002345678'),
('Luis Rodríguez','luisr@mail.com','3003456789'),
('Carla Torres','carlat@mail.com','3004567890'),
('Pedro Martínez','pedrom@mail.com','3005678901');

INSERT INTO pedidos(cliente_id, producto, cantidad, fecha) VALUES
(1,'Laptop',2,'2025-11-21'),
(2,'Celular',5,'2025-11-22'),
(3,'Impresora',1,'2025-11-23'),
(4,'Monitor',3,'2025-11-24'),
(5,'Teclado',4,'2025-11-25');
