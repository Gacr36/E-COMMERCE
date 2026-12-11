//INICIALIZAR LA BASE DE DATOS

const db = require("./db");

// Inicializar las tablas de la tienda
const initDB = async () => {
  try {
    console.log("Inicializando base de datos E-COMMERCE...");

    // Tabla de usuarios
    await db.query(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                email VARCHAR(150) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                rol VARCHAR(20) NOT NULL DEFAULT 'cliente',
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB
        `);

    // Tabla de categorías
    await db.query(`
            CREATE TABLE IF NOT EXISTS categorias (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL UNIQUE,
                descripcion TEXT,
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB
        `);

    // Tabla de productos
    await db.query(`
            CREATE TABLE IF NOT EXISTS productos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                categoria_id INT,
                nombre VARCHAR(150) NOT NULL,
                descripcion TEXT,
                precio DECIMAL(10,2) NOT NULL,
                stock INT NOT NULL DEFAULT 0,
                imagen VARCHAR(255),
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (categoria_id)
                    REFERENCES categorias(id)
                    ON DELETE SET NULL
            ) ENGINE=InnoDB
        `);

    // Tabla de pedidos
    await db.query(`
            CREATE TABLE IF NOT EXISTS pedidos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                usuario_id INT NOT NULL,
                total DECIMAL(10,2) NOT NULL,
                estado VARCHAR(30) NOT NULL DEFAULT 'pendiente',
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (usuario_id)
                    REFERENCES usuarios(id)
            ) ENGINE=InnoDB
        `);

    // Tabla de detalles de pedidos
    await db.query(`
            CREATE TABLE IF NOT EXISTS detalle_pedidos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                pedido_id INT NOT NULL,
                producto_id INT NOT NULL,
                cantidad INT NOT NULL,
                precio_unitario DECIMAL(10,2) NOT NULL,
                FOREIGN KEY (pedido_id)
                    REFERENCES pedidos(id),
                FOREIGN KEY (producto_id)
                    REFERENCES productos(id)
            ) ENGINE=InnoDB
        `);

    // Tabla de pagos
    await db.query(`
            CREATE TABLE IF NOT EXISTS pagos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                pedido_id INT NOT NULL,
                metodo_pago VARCHAR(50) NOT NULL,
                monto DECIMAL(10,2) NOT NULL,
                estado VARCHAR(30) NOT NULL DEFAULT 'pendiente',
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (pedido_id)
                    REFERENCES pedidos(id)
            ) ENGINE=InnoDB
        `);

    console.log("Tablas creadas correctamente.");
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error.message);
    throw error;
  }
};

module.exports = initDB;
