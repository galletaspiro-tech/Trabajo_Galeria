const formAgenda = document.getElementById('form-agenda');
const mensajeEstado = document.getElementById('mensaje-estado');
const contenedorPedidos = document.getElementById('contenedor-pedidos');
const selectEvento = document.getElementById('evento');
const inputPrecioTotal = document.getElementById('precioTotal');
const inputFechaPedido = document.getElementById('fechaPedido');
const inputFechaEntrega = document.getElementById('fechaEntrega');

let listaPedidos = [];

// Función para asignar la fecha actual local en formato YYYY-MM-DD
function establecerFechaHoy() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    const fechaFormateada = `${anio}-${mes}-${dia}`;

    inputFechaPedido.value = fechaFormateada;
    inputFechaEntrega.min = fechaFormateada; // Evita elegir días pasados en el calendario
}

document.addEventListener('DOMContentLoaded', () => {
    establecerFechaHoy();
    mostrarPedidos();
});

// Actualizar precio al seleccionar un evento
selectEvento.addEventListener('change', () => {
    const opcionSeleccionada = selectEvento.options[selectEvento.selectedIndex];
    const precio = opcionSeleccionada.getAttribute('data-precio') || 0;
    inputPrecioTotal.value = precio;
});

formAgenda.addEventListener('submit', (agenda) => {
    agenda.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const evento = selectEvento.value;
    const precioTotal = parseFloat(inputPrecioTotal.value);
    const fechaPedido = inputFechaPedido.value;
    const anticipo = parseFloat(document.getElementById('anticipo').value);
    const fechaEntrega = inputFechaEntrega.value;
    const descripcion = document.getElementById('descripcion').value.trim();
    const estatus = document.getElementById('estatus').value;

    if (!nombre || !evento || isNaN(anticipo) || !fechaEntrega || !descripcion || !estatus) {
        mostrarMensaje('Por favor, completa todos los campos obligatorios.', '#dc2626');
        return;
    }

    if (anticipo < 0) {
        mostrarMensaje('El anticipo no puede ser negativo.', '#dc2626');
        return;
    }

    if (anticipo > precioTotal) {
        mostrarMensaje('El anticipo no puede ser mayor al precio del evento.', '#dc2626');
        return;
    }

    if (fechaEntrega < fechaPedido) {
        mostrarMensaje('La fecha de entrega no puede ser anterior a la fecha de pedido.', '#dc2626');
        return;
    }

    const debe = precioTotal - anticipo;

    listaPedidos.push({
        nombre: nombre,
        evento: evento,
        debe: debe,
        descripcion: descripcion
    });

    mostrarPedidos();
    mostrarMensaje('¡Trabajo guardado en la lista!', '#16a34a');
    
    formAgenda.reset();
    inputPrecioTotal.value = 0;
    establecerFechaHoy(); // Vuelve a poner la fecha de hoy tras limpiar el formulario
});

function mostrarMensaje(texto, color) {
    mensajeEstado.textContent = texto;
    mensajeEstado.style.color = color;
}

function mostrarPedidos() {
    contenedorPedidos.innerHTML = '';

    if (listaPedidos.length === 0) {
        contenedorPedidos.innerHTML = '<p style="color: #64748b;">No hay trabajos agendados aún.</p>';
        return;
    }

    listaPedidos.forEach((pedido, index) => {
        const textoDeuda = pedido.debe > 0 
            ? `Debe: $${pedido.debe.toLocaleString('es-MX')}` 
            : 'Pagado';

        contenedorPedidos.innerHTML += `
            <div class="pedido-item">
                <div class="pedido-cabecera">
                    <div>
                        <strong>${pedido.nombre}</strong> — 
                        <span class="badge-evento">${pedido.evento}</span> — 
                        <strong>${textoDeuda}</strong>
                    </div>
                    <div class="pedido-botones">
                        <button type="button" class="btn-eliminar-item" onclick="eliminarPedido(${index})">Eliminar</button>
                        <button type="button" class="btn-ver-desc">Descripción</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function eliminarPedido(index) {
    listaPedidos.splice(index, 1);
    mostrarPedidos();
    mostrarMensaje('Registro eliminado.', '#64748b');
}