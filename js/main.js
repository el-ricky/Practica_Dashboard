let paginaActual = 1;
const productosPorPagina = 10;
let totalProductos = 0;
let busquedaActual = '';
let categoriaActual = '';
let ordenActual = null;

window.addEventListener("load", () => {
    cargarCategorias();
    cargarProductos();
    
    document.getElementById("form-busqueda").addEventListener("submit", manejarBusqueda);
    document.getElementById('select-categoria').addEventListener('change', manejarCambioCategoria);
    document.getElementById('select-ordenar').addEventListener('change', manejarCambioOrden);
    document.getElementById('btn-anterior').addEventListener('click', paginaAnterior);
    document.getElementById('btn-siguiente').addEventListener('click', paginaSiguiente);
});

function cargarCategorias() {
    obtenerCategorias()
        .then(categorias => {
            cargarCategoriasEnSelect(categorias);
        });
}

function manejarCambioCategoria(e) {
    categoriaActual = e.target.value;
    paginaActual = 1;
    busquedaActual = '';
    document.getElementById("input-busqueda").value = '';
    cargarProductos();
}

function manejarCambioOrden(e) {
    const valor = e.target.value;
    
    if (valor === '') {
        ordenActual = null;
    } else {
        const [campo, orden] = valor.split('-');
        ordenActual = { campo, orden };
    }
    
    paginaActual = 1;
    cargarProductos();
}

function cargarProductos() {
    const skip = (paginaActual - 1) * productosPorPagina;
    let promesa;
    
    if (categoriaActual) {
        promesa = obtenerProductosPorCategoria(categoriaActual, { skip, limit: productosPorPagina });
    } else {
        promesa = obtenerProductos({ 
            skip, 
            limit: productosPorPagina, 
            busqueda: busquedaActual,
            ordenar: ordenActual
        });
    }
    
    promesa.then(datos => {
        totalProductos = datos.total;
        const totalPaginas = Math.ceil(totalProductos / productosPorPagina);
        
        mostrarProductos(datos.products);
        actualizarPaginacion(paginaActual, totalPaginas);
        mostrarControlesPaginacion(true);
    });
}

function manejarBusqueda(e) {
    e.preventDefault();
    busquedaActual = document.getElementById("input-busqueda").value.trim();
    categoriaActual = '';
    document.getElementById('select-categoria').value = '';
    paginaActual = 1;
    cargarProductos();
}

function paginaAnterior() {
    if (paginaActual > 1) {
        paginaActual--;
        cargarProductos();
    }
}

function paginaSiguiente() {
    const totalPaginas = Math.ceil(totalProductos / productosPorPagina);
    if (paginaActual < totalPaginas) {
        paginaActual++;
        cargarProductos();
    }
}

function verDetalleProducto(id) {
    obtenerProductoPorId(id)
        .then(producto => {
            mostrarDetalleProducto(producto);
            mostrarControlesPaginacion(false);
        });
}

function volverAProductos() {
    cargarProductos();
}

function irAEditar(id) {
    window.location.href = `agregar.html?id=${id}`;
}

function confirmarEliminar(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        eliminarProducto(id)
            .then(() => {
                alert('Producto eliminado correctamente (simulado)');
                cargarProductos();
            });
    }
}