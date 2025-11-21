const router = require("express").Router();
const db = require("../db");

router.get("/", async (req, res) => {
    const [rows] = await db.query(`
        SELECT p.id, c.nombre AS cliente, p.producto, p.cantidad, p.fecha
        FROM pedidos p
        JOIN clientes c ON p.cliente_id = c.id
    `);
    res.json(rows);
});

router.post("/", async (req, res) => {
    const { cliente_id, producto, cantidad, fecha } = req.body;
    if (!cliente_id || !producto || !cantidad || !fecha) return res.status(400).json({ error: "Todos los campos son obligatorios" });

    await db.query("INSERT INTO pedidos(cliente_id, producto, cantidad, fecha) VALUES (?, ?, ?, ?)", [cliente_id, producto, cantidad, fecha]);
    res.json({ mensaje: "Pedido creado" });
});

router.put("/:id", async (req, res) => {
    const { cliente_id, producto, cantidad, fecha } = req.body;
    await db.query("UPDATE pedidos SET cliente_id=?, producto=?, cantidad=?, fecha=? WHERE id=?", [cliente_id, producto, cantidad, fecha, req.params.id]);
    res.json({ mensaje: "Pedido actualizado" });
});

router.delete("/:id", async (req, res) => {
    await db.query("DELETE FROM pedidos WHERE id=?", [req.params.id]);
    res.json({ mensaje: "Pedido eliminado" });
});

module.exports = router;
