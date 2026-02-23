const users = [
  { id: 1, name: "Felipe Carvajal", email: "andrezx00@gmail.com", city: "Medellín" },
  { id: 2, name: "Carlos Ruiz", email: "carlos@email.com", city: "Bogotá" },
  { id: 3, name: "Sofía Martínez", email: "sofia@email.com", city: "Cali" },
  { id: 4, name: "Andrés López", email: "andres@email.com", city: "Barranquilla" },
  { id: 5, name: "Valentina Torres", email: "valentina@email.com", city: "Cartagena" }
];

const products = [
  { id: 101, userId: 1, name: "Laptop", price: 3500, status: "Enviado" },
  { id: 102, userId: 1, name: "Mouse Gamer", price: 150, status: "Entregado" },
  { id: 103, userId: 2, name: "Teclado Mecánico", price: 280, status: "En proceso" },
  { id: 104, userId: 3, name: "Monitor 24 pulgadas", price: 900, status: "Entregado" },
  { id: 105, userId: 3, name: "Base Refrigerante", price: 120, status: "Enviado" },
  { id: 106, userId: 4, name: "Audífonos Bluetooth", price: 200, status: "Cancelado" }
];

function tiempoRandom() {
  return Math.floor(Math.random() * 1000) + 1000;
}

function puedeFallar() {
  return Math.random() < 0.1;
}

function buscarUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (puedeFallar()) return reject("Error al buscar usuario ✖");

      const usuario = users.find(u => u.id === id);
      usuario ? resolve(usuario) : reject("Usuario no encontrado");
    }, tiempoRandom());
  });
}

function buscarPedidos(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (puedeFallar()) return reject("Error al buscar pedidos");

      const pedidos = products.filter(p => p.userId === userId);
      pedidos.length
        ? resolve(pedidos)
        : reject("No tiene pedidos");
    }, tiempoRandom());
  });
}

function buscarDetalle(pedido) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (puedeFallar()) return reject("Error al obtener detalles");

      resolve({
        ...pedido,
        fecha: new Date().toLocaleDateString(),
      });
    }, tiempoRandom());
  });
}

const btn = document.getElementById("btn");
const input = document.getElementById("userId");
const resultado = document.getElementById("resultado");

btn.addEventListener("click", async () => {
  const id = Number(input.value);

  if (isNaN(id) || id <= 0) {
    resultado.innerHTML = "Ingrese un ID válido";
    return;
  }

  resultado.innerHTML = "";
  btn.disabled = true;

  const loading = document.createElement("p");
  loading.textContent = "Cargando...";
  resultado.appendChild(loading);

  try {
    const usuario = await buscarUsuario(id);
    loading.remove();
    resultado.innerHTML += `
      <p>Usuario cargado</p>
      <p><strong>${usuario.name}</strong> - ${usuario.email} - ${usuario.city}</p>
    `;

    const pedidos = await buscarPedidos(usuario.id);
    resultado.innerHTML += `<p>Pedidos cargados (${pedidos.length})</p>`;

    const ultimoPedido = pedidos[pedidos.length - 1];

    const detalle = await buscarDetalle(ultimoPedido);
    resultado.innerHTML += `
      <p>Detalles cargados</p>
      <p>
        Producto: ${detalle.name} <br>
        Precio: $${detalle.price} <br>
        Estado: ${detalle.status} <br>
        Fecha: ${detalle.fecha} <br>
      </p>
    `;

  } catch (error) {
    resultado.innerHTML = `<p style="color:red;">${error}</p>`;
  } finally {
    btn.disabled = false;
  }
});