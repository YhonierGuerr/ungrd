const router = require("express").Router();
const db = require("../db");

router.get("/", async (req, res) => {
    const [rows] = await db.query("SELECT * FROM clientes");
    res.json(rows);
});

router.post("/", async (req, res) => {
    const { nombre, correo, telefono } = req.body;
    if (!nombre || !correo) return res.status(400).json({ error: "Nombre y correo obligatorios" });

    await db.query("INSERT INTO clientes(nombre, correo, telefono) VALUES (?, ?, ?)", [nombre, correo, telefono]);
    res.json({ mensaje: "Cliente creado" });
});

router.put("/:id", async (req, res) => {
    const { nombre, correo, telefono } = req.body;
    await db.query("UPDATE clientes SET nombre=?, correo=?, telefono=? WHERE id=?", [nombre, correo, telefono, req.params.id]);
    res.json({ mensaje: "Cliente actualizado" });
});

router.delete("/:id", async (req, res) => {
    try {
        await db.query("DELETE FROM clientes WHERE id=?", [req.params.id]);
        res.json({ mensaje: "Cliente eliminado" });
    } catch (error) {
        res.status(400).json({ error: "No se puede eliminar un cliente con pedidos" });
    }
});

module.exports = router;
