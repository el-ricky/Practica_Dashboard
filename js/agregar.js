const urlParams = new URLSearchParams(window.location.search);
const productoId = urlParams.get('id');

window.addEventListener('load', () => {
    if (productoId) {
        cargarProductoParaEditar(productoId);
    }
    
    document.getElementById('form-producto').addEventListener('submit', guardarProducto);
});

function cargarProductoParaEditar(id) {
    document.getElementById('titulo-pagina').textContent = 'EDITAR PRODUCTO';
    
    obtenerProductoPorId(id)
        .then(producto => {
            document.getElementById('producto-id').value = producto.id;
            document.getElementById('producto-titulo').value = producto.title;
            document.getElementById('producto-precio').value = producto.price;
            document.getElementById('producto-descripcion').value = producto.description;
            document.getElementById('producto-marca').value = producto.brand;
            document.getElementById('producto-categoria').value = producto.category;
        });
}

function guardarProducto(e) {
    e.preventDefault();
    
    const id = document.getElementById('producto-id').value;
    const producto = {
        title: document.getElementById('producto-titulo').value,
        price: parseFloat(document.getElementById('producto-precio').value),
        description: document.getElementById('producto-descripcion').value,
        brand: document.getElementById('producto-marca').value,
        category: document.getElementById('producto-categoria').value
    };
    
    if (id) {
        actualizarProducto(id, producto)
            .then(() => {
                alert(' Producto actualizado correctamente (simulado)');
                volver();
            });
    } else {
        crearProducto(producto)
            .then(() => {
                alert('Producto creado correctamente (simulado)');
                volver();
            });
    }
}

function volver() {
    window.location.href = 'index.html';
}