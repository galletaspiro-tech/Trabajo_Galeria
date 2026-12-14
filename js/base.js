let pedidos = [
    {
        nombre: 'Ana López',
        fechaPedido: '2026-12-01',
        fechaEntrega: '2026-12-15',
        evento: 'Boda',
        precio: 12000,
        anticipo: 5000,
        debe: 7000,
        estatus: 'En proceso',
        descripcion: 'Cobertura completa en iglesia y salón'
    },
    {
        nombre: 'Carlos Ruiz',
        fechaPedido: '2026-12-02',
        fechaEntrega: '2026-12-18',
        evento: 'XV Años',
        precio: 9500,
        anticipo: 4500,
        debe: 5000,
        estatus: 'En proceso',
        descripcion: 'Sesión previa en parque y fiesta'
    },
    {
        nombre: 'Mariana Torres',
        fechaPedido: '2026-12-03',
        fechaEntrega: '2026-12-14',
        evento: 'Bautizo',
        precio: 4500,
        anticipo: 2000,
        debe: 2500,
        estatus: 'Pendiente',
        descripcion: 'Misa en parroquia y comida familiar'
    },
    {
        nombre: 'Jorge Hernández',
        fechaPedido: '2026-12-04',
        fechaEntrega: '2026-12-12',
        evento: 'Graduación',
        precio: 5500,
        anticipo: 5500,
        debe: 0,
        estatus: 'Completado',
        descripcion: 'Fotos individuales con toga y foto grupal'
    },
    {
        nombre: 'Sofía Mendoza',
        fechaPedido: '2026-12-05',
        fechaEntrega: '2026-12-16',
        evento: 'Sesión Familiar',
        precio: 2500,
        anticipo: 1000,
        debe: 1500,
        estatus: 'Pendiente',
        descripcion: 'Sesión al aire libre para 5 personas'
    },
    {
        nombre: 'Luis Ramírez',
        fechaPedido: '2026-12-06',
        fechaEntrega: '2026-12-19',
        evento: 'Baby Shower',
        precio: 3500,
        anticipo: 1500,
        debe: 2000,
        estatus: 'En proceso',
        descripcion: 'Cobertura de 3 horas y entrega digital'
    },
    {
        nombre: 'Valeria Castro',
        fechaPedido: '2026-12-07',
        fechaEntrega: '2026-12-21',
        evento: 'Primera Comunión',
        precio: 4800,
        anticipo: 2800,
        debe: 2000,
        estatus: 'Pendiente',
        descripcion: 'Ceremonia religiosa y retrato con padrinos'
    },
    {
        nombre: 'Diego Morales',
        fechaPedido: '2026-12-08',
        fechaEntrega: '2026-12-22',
        evento: 'Evento Empresarial',
        precio: 7000,
        anticipo: 3500,
        debe: 3500,
        estatus: 'Pendiente',
        descripcion: 'Posada de fin de año y entrega de reconocimientos'
    }
];

let tablaPedidos = document.querySelector("#tablaPedidos");
tablaPedidos.innerHTML = "";
for (x of pedidos) {
    let fila = document.createElement("tr");
    let textoDebe = x.debe > 0 ? `$${x.debe}` : "Pagado";

    fila.innerHTML = `<td>${x.nombre}</td>
    <td>${x.fechaPedido}</td>
    <td>${x.fechaEntrega}</td>
    <td>${x.evento}</td>
    <td>$${x.precio}</td>
    <td>$${x.anticipo}</td>
    <td><strong>${textoDebe}</strong></td>
    <td>${x.estatus}</td>
    <td>${x.descripcion}</td>
    <td><button type="button" class="btn-eliminar" onclick="eliminarFila(this)">Eliminar</button></td>`;

    tablaPedidos.appendChild(fila);
}