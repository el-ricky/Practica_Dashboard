const API_URL = 'https://dummyjson.com/products';

function obtenerProductos(opciones = {}) {
    const { skip = 0, limit = 10, busqueda = '', ordenar = null } = opciones;
    
    let url = busqueda 
        ? `${API_URL}/search?q=${busqueda}&limit=${limit}&skip=${skip}`
        : `${API_URL}?limit=${limit}&skip=${skip}`;
    
    if (ordenar) {
        url += `&sortBy=${ordenar.campo}&order=${ordenar.orden}`;
    }
    
    return fetch(url)
        .then(res => res.json());
}

function obtenerProductoPorId(id) {
    return fetch(`${API_URL}/${id}`)
        .then(res => res.json());
}

function obtenerCategorias() {
    return fetch(`${API_URL}/category-list`)
        .then(res => res.json());
}

function obtenerProductosPorCategoria(categoria, opciones = {}) {
    const { skip = 0, limit = 10 } = opciones;
    return fetch(`${API_URL}/category/${categoria}?limit=${limit}&skip=${skip}`)
        .then(res => res.json());
}

function crearProducto(producto) {
    return fetch(`${API_URL}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
    })
    .then(res => res.json());
}

function actualizarProducto(id, producto) {
    return fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto)
    })
    .then(res => res.json());
}

function eliminarProducto(id) {
    return fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
    .then(res => res.json());
}