function mostrarProductos(productos) {
    const contenedor = document.querySelector(".contenedor-productos");
    contenedor.innerHTML = "";
    
    if (productos.length === 0) {
        contenedor.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px;">
                <h2>No se encontraron productos</h2>
            </div>
        `;
        return;
    }
    
    productos.forEach(producto => {
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${producto.thumbnail}" alt="${producto.title}" onclick="verDetalleProducto(${producto.id})">
                <h3 onclick="verDetalleProducto(${producto.id})">${producto.title}</h3>
                <p><strong>Precio:</strong> $${producto.price}</p>
                <p><strong>Categoría:</strong> ${producto.category}</p>
                <p><strong>Rating:</strong> ${producto.rating} ⭐</p>
                
                <div class="producto-acciones">
                    <button class="btn-editar" onclick="irAEditar(${producto.id})">✏️ Editar</button>
                    <button class="btn-eliminar" onclick="confirmarEliminar(${producto.id})">🗑️ Eliminar</button>
                </div>
            </div>
        `;
    });
}

function mostrarDetalleProducto(producto) {
    const contenedor = document.querySelector(".contenedor-productos");
    
    let html = `
        <div class="detalle-producto">
            <div class="detalle-img">
                <img src="${producto.thumbnail}" alt="${producto.title}">
            </div>
            <div class="detalle-info">
                <h2>${producto.title}</h2>
                <p>${producto.description}</p>
                <p><strong>Precio:</strong> $${producto.price}</p>
                <p><strong>Marca:</strong> ${producto.brand}</p>
                <div class="acciones">
                    <button class="btn-comprar">Comprar</button>
                    <button class="btn-regresar" onclick="volverAProductos()">Regresar</button>
                </div>
                <div class="reviews-section"><h3>Opiniones</h3>`;
    
    producto.reviews.forEach(review => {
        html += `
            <div class="review-item">
                <p><strong>${review.reviewerName}</strong></p>
                <p>${review.comment}</p>
            </div>`;
    });
    
    html += `</div></div></div>`;
    contenedor.innerHTML = html;
}

function cargarCategoriasEnSelect(categorias) {
    const select = document.getElementById('select-categoria');
    categorias.forEach(cat => {
        select.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
}

function actualizarPaginacion(paginaActual, totalPaginas) {
    document.getElementById('info-pagina').textContent = `Página ${paginaActual} de ${totalPaginas}`;
    document.getElementById('btn-anterior').disabled = paginaActual === 1;
    document.getElementById('btn-siguiente').disabled = paginaActual === totalPaginas;
}

function mostrarControlesPaginacion(visible) {
    document.querySelector('.controles-paginacion').style.display = visible ? 'flex' : 'none';
}