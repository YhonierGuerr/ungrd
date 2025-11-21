const API = "http://localhost:3000";

// Detecta en qué página estás
document.addEventListener("DOMContentLoaded", () => {
    if (document.body.contains(document.querySelector("#tablaClientes"))) {
        cargarClientes();
        document.querySelector("#formCliente").addEventListener("submit", guardarCliente);
    }

    if (document.body.contains(document.querySelector("#tablaPedidos"))) {
        cargarPedidos();
        cargarClientesSelect();
        document.querySelector("#formPedido").addEventListener("submit", guardarPedido);
    }
});

/* ==========================
       CLIENTES
========================== */
async function cargarClientes() {
    const res = await fetch(`${API}/clientes`);
    const data = await res.json();

    const tabla = document.querySelector("#tablaClientes");
    tabla.innerHTML = "";

    data.forEach(c => {
        tabla.innerHTML += `
            <tr>
                <td>${c.id}</td>
                <td>${c.nombre}</td>
                <td>${c.correo}</td>
                <td>${c.telefono || ""}</td>
                <td>
                    <button class="action-btn edit" onclick='editarCliente(${JSON.stringify(c)})'>Editar</button>
                    <button class="action-btn delete" onclick='eliminarCliente(${c.id})'>Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function editarCliente(c) {
    document.querySelector("#id").value = c.id;
    document.querySelector("#nombre").value = c.nombre;
    document.querySelector("#correo").value = c.correo;
    document.querySelector("#telefono").value = c.telefono;
}

async function guardarCliente(e) {
    e.preventDefault();

    const id = document.querySelector("#id").value;
    const cliente = {
        nombre: document.querySelector("#nombre").value,
        correo: document.querySelector("#correo").value,
        telefono: document.querySelector("#telefono").value
    };

    if (id) {
        await fetch(`${API}/clientes/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cliente)
        });
    } else {
        await fetch(`${API}/clientes`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cliente)
        });
    }

    document.querySelector("#formCliente").reset();
    cargarClientes();
}

async function eliminarCliente(id) {
    if (!confirm("¿Eliminar este cliente?")) return;

    const res = await fetch(`${API}/clientes/${id}`, { method: "DELETE" });
    const json = await res.json();

    if (json.error) alert(json.error);

    cargarClientes();
}

/* ==========================
       PEDIDOS
========================== */
async function cargarPedidos() {
    const res = await fetch(`${API}/pedidos`);
    const data = await res.json();

    const tabla = document.querySelector("#tablaPedidos");
    tabla.innerHTML = "";

    data.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.id}</td>
                <td>${p.cliente}</td>
                <td>${p.producto}</td>
                <td>${p.cantidad}</td>
                <td>${p.fecha}</td>
                <td>
                    <button class="action-btn edit" onclick='editarPedido(${JSON.stringify(p)})'>Editar</button>
                    <button class="action-btn delete" onclick='eliminarPedido(${p.id})'>Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function editarPedido(p) {
    document.querySelector("#id").value = p.id;
    document.querySelector("#producto").value = p.producto;
    document.querySelector("#cantidad").value = p.cantidad;
    document.querySelector("#fecha").value = p.fecha;

    const clienteSelect = document.querySelector("#cliente_id");
    [...clienteSelect.options].forEach(o => {
        if (o.text === p.cliente) o.selected = true;
    });
}

async function cargarClientesSelect() {
    const res = await fetch(`${API}/clientes`);
    const clientes = await res.json();

    const select = document.querySelector("#cliente_id");
    select.innerHTML = "";

    clientes.forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
    });
}

async function guardarPedido(e) {
    e.preventDefault();

    const id = document.querySelector("#id").value;
    const pedido = {
        cliente_id: document.querySelector("#cliente_id").value,
        producto: document.querySelector("#producto").value,
        cantidad: document.querySelector("#cantidad").value,
        fecha: document.querySelector("#fecha").value
    };

    if (id) {
        await fetch(`${API}/pedidos/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pedido)
        });
    } else {
        await fetch(`${API}/pedidos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pedido)
        });
    }

    document.querySelector("#formPedido").reset();
    cargarPedidos();
}

async function eliminarPedido(id) {
    if (!confirm("¿Eliminar este pedido?")) return;

    await fetch(`${API}/pedidos/${id}`, { method: "DELETE" });

    cargarPedidos();
}
