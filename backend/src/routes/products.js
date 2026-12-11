//cuando solicite una peticion get a la ruta de productos, el backend consultara MySQL
// y devolvera los productos en formatos JSON

const express = require("express");
const router = express.Router();

const db = require("../db/db");

// Consultar todos los productos
router.get("/", async (req, res) => {
  try {
    const [productos] = await db.query(`
            SELECT * FROM productos
            ORDER BY id DESC
        `);

    res.json(productos);
  } catch (error) {
    console.error("Error al consultar productos:", error.message);
    res.status(500).json({
      mensaje: "Error al consultar los productos",
    });
  }
});

//Registrar un nuevo producto
router.post("/", async (req, res) => {
  try {
    const { categoria_id, nombre, descripcion, precio, stock, imagen } =
      req.body;

    // Validar los datos obligatorios
    if (!nombre || precio === undefined || Number(precio) < 0) {
      return res.status(400).json({
        mensaje: "El nombre y un precio válido son obligatorios",
      });
    }

    const [resultado] = await db.query(
      `INSERT INTO productos
            (categoria_id, nombre, descripcion, precio, stock, imagen)
            VALUES (?, ?, ?, ?, ?, ?)`,
      [
        categoria_id || null,
        nombre,
        descripcion || null,
        Number(precio),
        Number(stock) || 0,
        imagen || null,
      ],
    );

    res.status(201).json({
      mensaje: "Producto registrado correctamente",
      id: resultado.insertId,
    });
  } catch (error) {
    console.error("Error al registrar producto:", error.message);
    res.status(500).json({
      mensaje: "Error al registrar el producto",
    });
  }
});

// Actualizar un producto existente
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { categoria_id, nombre, descripcion, precio, stock, imagen } =
      req.body;

    if (!nombre || precio === undefined || Number(precio) < 0) {
      return res.status(400).json({
        mensaje: "El nombre y un precio válido son obligatorios",
      });
    }

    const [resultado] = await db.query(
      `UPDATE productos
             SET categoria_id = ?,
                 nombre = ?,
                 descripcion = ?,
                 precio = ?,
                 stock = ?,
                 imagen = ?
             WHERE id = ?`,
      [
        categoria_id || null,
        nombre,
        descripcion || null,
        Number(precio),
        Number(stock) || 0,
        imagen || null,
        id,
      ],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Producto no encontrado",
      });
    }

    res.json({
      mensaje: "Producto actualizado correctamente",
    });
  } catch (error) {
    console.error("Error al actualizar producto:", error.message);
    res.status(500).json({
      mensaje: "Error al actualizar el producto",
    });
  }
});

// Eliminar un producto
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [resultado] = await db.query("DELETE FROM productos WHERE id = ?", [
      id,
    ]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Producto no encontrado",
      });
    }

    res.json({
      mensaje: "Producto eliminado correctamente",
    });
  } catch (error) {
    console.error("Error al eliminar producto:", error.message);
    res.status(500).json({
      mensaje: "Error al eliminar el producto",
    });
  }
});

module.exports = router;
