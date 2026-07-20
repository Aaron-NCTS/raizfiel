/* ===========================================================
   RAÍZ FIEL — Interactividad de demostración
   Todas las funciones de compra son simuladas y viven solo
   en el navegador. No hay backend ni pagos reales.
   =========================================================== */

(function () {
  "use strict";

  const formatoPrecio = (n) =>
    "$" + n.toLocaleString("es-MX", { maximumFractionDigits: 0 });

  const estadoTexto = { disponible: "Disponible", reservado: "Reservado", proximamente: "Próximamente" };

  // ------- Estado en memoria (solo para esta sesión) -------
  const estadoApp = {
    favoritos: new Set(),
    carrito: new Map(), // id -> { producto, cantidad }
    filtroAnimal: "Todos",
    filtroProducto: "Todos",
    busqueda: ""
  };

  /* ============ TOAST ============ */
  let toastTimer = null;
  function mostrarToast(mensaje) {
    const toast = document.getElementById("toast");
    document.getElementById("toast-texto").textContent = mensaje;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  /* ============ FILTROS DE ANIMALES ============ */
  function etiquetasUnicas() {
    return ["Todos", ...Array.from(new Set(ANIMALES.map(a => a.etiqueta)))];
  }

  function renderFiltrosAnimales() {
    const contenedor = document.getElementById("filtros-animales");
    contenedor.innerHTML = "";
    etiquetasUnicas().forEach((etq) => {
      const btn = document.createElement("button");
      btn.className = "filtro-chip" + (etq === estadoApp.filtroAnimal ? " activo" : "");
      btn.textContent = etq;
      btn.setAttribute("role", "tab");
      btn.addEventListener("click", () => {
        estadoApp.filtroAnimal = etq;
        renderFiltrosAnimales();
        renderAnimales();
      });
      contenedor.appendChild(btn);
    });
  }

  function animalCoincideBusqueda(a, termino) {
    if (!termino) return true;
    const t = termino.toLowerCase();
    return a.nombre.toLowerCase().includes(t) || a.tipo.toLowerCase().includes(t) || a.raza.toLowerCase().includes(t);
  }

  function renderAnimales() {
    const grid = document.getElementById("grid-animales");
    grid.innerHTML = "";
    const lista = ANIMALES.filter((a) => {
      const pasaFiltro = estadoApp.filtroAnimal === "Todos" || a.etiqueta === estadoApp.filtroAnimal;
      const pasaBusqueda = animalCoincideBusqueda(a, estadoApp.busqueda);
      return pasaFiltro && pasaBusqueda;
    });

    if (lista.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--texto-secundario);padding:30px 0;">No encontramos animales que coincidan con tu búsqueda.</p>`;
      return;
    }

    lista.forEach((a) => grid.appendChild(crearTarjetaAnimal(a)));
  }

  function crearTarjetaAnimal(a) {
    const esFav = estadoApp.favoritos.has(a.id);
    const el = document.createElement("article");
    el.className = "tarjeta-animal";
    el.innerHTML = `
      <div class="tarjeta-animal__media">
        <span class="tarjeta-animal__estado estado-${a.estado}">${estadoTexto[a.estado]}</span>
        <button class="tarjeta-animal__fav ${esFav ? "activo" : ""}" aria-label="Agregar a favoritos" data-id="${a.id}">
          <svg viewBox="0 0 24 24" fill="${esFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
        <img src="${a.img}" alt="Ilustración de ${a.tipo.toLowerCase()} llamado ${a.nombre}" loading="lazy">
      </div>
      <div class="tarjeta-animal__cuerpo">
        <div class="tarjeta-animal__linea-superior">
          <div>
            <div class="tarjeta-animal__tipo">${a.tipo}</div>
            <div class="tarjeta-animal__nombre">${a.nombre}</div>
          </div>
        </div>
        <div class="tarjeta-animal__meta">
          <span>${a.edad}</span><span>·</span><span>${a.sexo}</span><span>·</span><span>${a.tamano}</span>
        </div>
        <p class="tarjeta-animal__desc">${a.desc}</p>
        <div class="tarjeta-animal__badges">
          <span class="badge badge--cuidado">Cuidado: ${a.cuidado}</span>
          <span class="badge">${a.etiqueta}</span>
        </div>
        <div class="tarjeta-animal__precio-linea">
          <div class="tarjeta-animal__precio">${formatoPrecio(a.precio)}<br><small>cuota responsable</small></div>
        </div>
        <div class="tarjeta-animal__acciones">
          <button class="btn btn--secundario btn--sm" data-ver="${a.id}">Ver información</button>
          <button class="btn btn--primario btn--sm" data-solicitar="${a.id}">Agregar solicitud</button>
        </div>
      </div>
    `;
    return el;
  }

  /* ============ FICHA MODAL DE ANIMAL ============ */
  function abrirFicha(id) {
    const a = ANIMALES.find((x) => x.id === id);
    if (!a) return;
    const contenido = document.getElementById("modal-ficha-contenido");
    contenido.innerHTML = `
      <div class="modal-ficha__media"><img src="${a.img}" alt="Ilustración de ${a.tipo.toLowerCase()} llamado ${a.nombre}"></div>
      <div class="modal-ficha__info">
        <div class="modal-ficha__tipo">${a.tipo}</div>
        <h3 class="modal-ficha__nombre">${a.nombre}</h3>
        <div class="modal-ficha__tags">
          <span class="badge badge--cuidado">Cuidado: ${a.cuidado}</span>
          <span class="badge">${a.etiqueta}</span>
          <span class="tarjeta-animal__estado estado-${a.estado}" style="position:static;">${estadoTexto[a.estado]}</span>
        </div>
        <p class="modal-ficha__descripcion">${a.desc}</p>
        <div class="modal-ficha__datos">
          <div><div class="modal-ficha__dato-label">Raza / variedad</div><div class="modal-ficha__dato-valor">${a.raza}</div></div>
          <div><div class="modal-ficha__dato-label">Edad</div><div class="modal-ficha__dato-valor">${a.edad}</div></div>
          <div><div class="modal-ficha__dato-label">Sexo</div><div class="modal-ficha__dato-valor">${a.sexo}</div></div>
          <div><div class="modal-ficha__dato-label">Tamaño</div><div class="modal-ficha__dato-valor">${a.tamano}</div></div>
          <div><div class="modal-ficha__dato-label">Espacio recomendado</div><div class="modal-ficha__dato-valor">${a.espacio}</div></div>
          <div><div class="modal-ficha__dato-label">Compatibilidad familiar</div><div class="modal-ficha__dato-valor">${a.familia}</div></div>
        </div>
        <div class="modal-ficha__precio-linea">
          <div class="modal-ficha__precio">${formatoPrecio(a.precio)}<br><small style="font-size:12px;color:var(--texto-secundario);font-weight:500;">cuota de adopción responsable</small></div>
        </div>
        <div class="modal-ficha__acciones">
          <button class="btn btn--secundario" id="fav-desde-modal" data-id="${a.id}">${estadoApp.favoritos.has(a.id) ? "Quitar de favoritos" : "Agregar a favoritos"}</button>
          <button class="btn btn--primario" data-solicitar="${a.id}">Agregar solicitud</button>
        </div>
      </div>
    `;
    document.getElementById("modal-fondo").classList.add("visible");
    document.body.style.overflow = "hidden";
  }

  function cerrarFicha() {
    document.getElementById("modal-fondo").classList.remove("visible");
    document.body.style.overflow = "";
  }

  /* ============ FAVORITOS ============ */
  function alternarFavorito(id) {
    if (estadoApp.favoritos.has(id)) {
      estadoApp.favoritos.delete(id);
      mostrarToast("Se quitó de tus favoritos");
    } else {
      estadoApp.favoritos.add(id);
      mostrarToast("Agregado a tus favoritos");
    }
    actualizarConteoFavoritos();
    renderAnimales();
  }

  function actualizarConteoFavoritos() {
    const contador = document.getElementById("conteo-favoritos");
    const n = estadoApp.favoritos.size;
    contador.textContent = n;
    contador.hidden = n === 0;
  }

  /* ============ PRODUCTOS ============ */
  function categoriasUnicas() {
    return ["Todos", ...Array.from(new Set(PRODUCTOS.map(p => p.categoria)))];
  }

  function renderFiltrosProductos() {
    const contenedor = document.getElementById("filtros-productos");
    contenedor.innerHTML = "";
    categoriasUnicas().forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = "filtro-chip" + (cat === estadoApp.filtroProducto ? " activo" : "");
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        estadoApp.filtroProducto = cat;
        renderFiltrosProductos();
        renderProductos();
      });
      contenedor.appendChild(btn);
    });
  }

  function productoCoincideBusqueda(p, termino) {
    if (!termino) return true;
    const t = termino.toLowerCase();
    return p.nombre.toLowerCase().includes(t) || p.categoria.toLowerCase().includes(t);
  }

  function renderProductos() {
    const grid = document.getElementById("grid-productos");
    grid.innerHTML = "";
    const lista = PRODUCTOS.filter((p) => {
      const pasaFiltro = estadoApp.filtroProducto === "Todos" || p.categoria === estadoApp.filtroProducto;
      const pasaBusqueda = productoCoincideBusqueda(p, estadoApp.busqueda);
      return pasaFiltro && pasaBusqueda;
    });

    if (lista.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;color:var(--texto-secundario);padding:30px 0;">No encontramos productos que coincidan con tu búsqueda.</p>`;
      return;
    }
    lista.forEach((p) => grid.appendChild(crearTarjetaProducto(p)));
  }

  function crearTarjetaProducto(p) {
    const el = document.createElement("article");
    el.className = "tarjeta-producto";
    el.innerHTML = `
      <div class="tarjeta-producto__media">
        ${p.precioAnterior ? `<span class="tarjeta-producto__promo">Oferta</span>` : ""}
        <img src="${p.icon}" alt="" style="width:56%;height:56%;object-fit:contain;" loading="lazy">
      </div>
      <div class="tarjeta-producto__cuerpo">
        <div class="tarjeta-producto__categoria">${p.categoria}</div>
        <div class="tarjeta-producto__nombre">${p.nombre}</div>
        <div class="tarjeta-producto__rating">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.9L22 9.6l-5.5 4.8L18 22l-6-3.6L6 22l1.5-7.6L2 9.6l7.1-.7z"/></svg>
          ${p.rating}
        </div>
        <div class="tarjeta-producto__precios">
          <span class="tarjeta-producto__precio">${formatoPrecio(p.precio)}</span>
          ${p.precioAnterior ? `<span class="tarjeta-producto__precio-anterior">${formatoPrecio(p.precioAnterior)}</span>` : ""}
        </div>
        <button class="tarjeta-producto__agregar" data-agregar="${p.id}">Agregar al carrito</button>
      </div>
    `;
    return el;
  }

  function renderPromociones() {
    const grid = document.getElementById("grid-promociones");
    grid.innerHTML = "";
    const lista = PRODUCTOS.filter((p) => p.precioAnterior);
    lista.forEach((p) => grid.appendChild(crearTarjetaProducto(p)));
  }

  /* ============ CARRITO ============ */
  function agregarAlCarrito(id) {
    const p = PRODUCTOS.find((x) => x.id === id);
    if (!p) return;
    const item = estadoApp.carrito.get(id);
    if (item) item.cantidad += 1;
    else estadoApp.carrito.set(id, { producto: p, cantidad: 1 });
    actualizarConteoCarrito();
    renderCarrito();
    mostrarToast(`${p.nombre} se agregó al carrito`);
  }

  function cambiarCantidad(id, delta) {
    const item = estadoApp.carrito.get(id);
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) estadoApp.carrito.delete(id);
    actualizarConteoCarrito();
    renderCarrito();
  }

  function quitarDelCarrito(id) {
    estadoApp.carrito.delete(id);
    actualizarConteoCarrito();
    renderCarrito();
  }

  function actualizarConteoCarrito() {
    const contador = document.getElementById("conteo-carrito");
    let total = 0;
    estadoApp.carrito.forEach((item) => (total += item.cantidad));
    contador.textContent = total;
    contador.hidden = total === 0;
  }

  function renderCarrito() {
    const cuerpo = document.getElementById("cuerpo-carrito");
    const pie = document.getElementById("pie-carrito");

    if (estadoApp.carrito.size === 0) {
      cuerpo.innerHTML = `
        <div class="panel-lateral__vacio">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1.5"/><circle cx="19" cy="21" r="1.5"/><path d="M2.5 3h2l2.6 12.6a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 8H6"/></svg>
          <p>Tu carrito está vacío.<br>Explora nuestros accesorios y alimentos.</p>
        </div>`;
      pie.innerHTML = "";
      return;
    }

    let subtotal = 0;
    cuerpo.innerHTML = "";
    estadoApp.carrito.forEach((item) => {
      subtotal += item.producto.precio * item.cantidad;
      const el = document.createElement("div");
      el.className = "item-carrito";
      el.innerHTML = `
        <div class="item-carrito__media"><img src="${item.producto.icon}" alt="" style="width:100%;height:100%;object-fit:contain;"></div>
        <div class="item-carrito__info">
          <div class="item-carrito__nombre">${item.producto.nombre}</div>
          <div class="item-carrito__precio">${formatoPrecio(item.producto.precio)}</div>
          <div class="item-carrito__controles">
            <button class="item-carrito__cantidad-btn" data-menos="${item.producto.id}">−</button>
            <span class="item-carrito__cantidad">${item.cantidad}</span>
            <button class="item-carrito__cantidad-btn" data-mas="${item.producto.id}">+</button>
            <button class="item-carrito__quitar" data-quitar="${item.producto.id}">Quitar</button>
          </div>
        </div>
      `;
      cuerpo.appendChild(el);
    });

    const envio = subtotal >= 899 ? 0 : 99;
    pie.innerHTML = `
      <div class="panel-lateral__subtotal-linea"><span>Subtotal</span><span>${formatoPrecio(subtotal)}</span></div>
      <div class="panel-lateral__subtotal-linea"><span>Envío</span><span>${envio === 0 ? "Gratis" : formatoPrecio(envio)}</span></div>
      <div class="panel-lateral__total-linea"><span>Total</span><span>${formatoPrecio(subtotal + envio)}</span></div>
      <button class="btn btn--primario btn--full" id="btn-finalizar">Finalizar pedido (demo)</button>
      <p class="panel-lateral__aviso">Esta es una tienda de demostración. No se procesan pagos ni pedidos reales.</p>
    `;
  }

  /* ============ PANELES: CARRITO / MENÚ MÓVIL ============ */
  function abrirCarrito() {
    document.getElementById("panel-carrito").classList.add("visible");
    document.getElementById("panel-fondo").classList.add("visible");
    document.body.style.overflow = "hidden";
  }
  function cerrarCarrito() {
    document.getElementById("panel-carrito").classList.remove("visible");
    document.getElementById("panel-fondo").classList.remove("visible");
    document.body.style.overflow = "";
  }

  function abrirMenuMovil() { document.getElementById("menu-movil").classList.add("visible"); }
  function cerrarMenuMovil() { document.getElementById("menu-movil").classList.remove("visible"); }

  /* ============ BÚSQUEDA GLOBAL ============ */
  function manejarBusqueda(valor) {
    estadoApp.busqueda = valor.trim();
    renderAnimales();
    renderProductos();
  }

  /* ============ DELEGACIÓN DE EVENTOS ============ */
  document.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-id]");
    if (favBtn && favBtn.classList.contains("tarjeta-animal__fav")) {
      alternarFavorito(favBtn.dataset.id);
      return;
    }
    if (e.target.id === "fav-desde-modal") {
      alternarFavorito(e.target.dataset.id);
      abrirFicha(e.target.dataset.id);
      return;
    }
    const verBtn = e.target.closest("[data-ver]");
    if (verBtn) { abrirFicha(verBtn.dataset.ver); return; }

    const solicitarBtn = e.target.closest("[data-solicitar]");
    if (solicitarBtn) {
      const a = ANIMALES.find((x) => x.id === solicitarBtn.dataset.solicitar);
      mostrarToast(`Solicitud para ${a ? a.nombre : "este animal"} enviada (demostración)`);
      return;
    }

    const agregarBtn = e.target.closest("[data-agregar]");
    if (agregarBtn) { agregarAlCarrito(agregarBtn.dataset.agregar); return; }

    const masBtn = e.target.closest("[data-mas]");
    if (masBtn) { cambiarCantidad(masBtn.dataset.mas, 1); return; }
    const menosBtn = e.target.closest("[data-menos]");
    if (menosBtn) { cambiarCantidad(menosBtn.dataset.menos, -1); return; }
    const quitarBtn = e.target.closest("[data-quitar]");
    if (quitarBtn) { quitarDelCarrito(quitarBtn.dataset.quitar); return; }

    if (e.target.id === "btn-finalizar") {
      mostrarToast("Pedido simulado registrado. ¡Gracias por tu confianza!");
      return;
    }

    const categoriaCard = e.target.closest("[data-categoria]");
    if (categoriaCard) {
      estadoApp.filtroProducto = categoriaCard.dataset.categoria;
      renderFiltrosProductos();
      renderProductos();
    }
  });

  document.getElementById("btn-carrito").addEventListener("click", abrirCarrito);
  document.getElementById("cerrar-carrito").addEventListener("click", cerrarCarrito);
  document.getElementById("panel-fondo").addEventListener("click", cerrarCarrito);

  document.getElementById("cerrar-modal").addEventListener("click", cerrarFicha);
  document.getElementById("modal-fondo").addEventListener("click", (e) => {
    if (e.target.id === "modal-fondo") cerrarFicha();
  });

  document.getElementById("btn-menu-movil").addEventListener("click", abrirMenuMovil);
  document.getElementById("cerrar-menu-movil").addEventListener("click", cerrarMenuMovil);
  document.querySelectorAll(".menu-movil__enlaces a").forEach((a) => a.addEventListener("click", cerrarMenuMovil));

  document.getElementById("btn-favoritos").addEventListener("click", () => {
    if (estadoApp.favoritos.size === 0) {
      mostrarToast("Aún no tienes animales favoritos");
      return;
    }
    document.getElementById("animales").scrollIntoView({ behavior: "smooth" });
    estadoApp.filtroAnimal = "Todos";
    estadoApp.busqueda = "";
    document.getElementById("campo-busqueda").value = "";
    renderFiltrosAnimales();
    const grid = document.getElementById("grid-animales");
    grid.innerHTML = "";
    ANIMALES.filter((a) => estadoApp.favoritos.has(a.id)).forEach((a) => grid.appendChild(crearTarjetaAnimal(a)));
  });

  document.getElementById("campo-busqueda").addEventListener("input", (e) => manejarBusqueda(e.target.value));

  document.getElementById("formulario-contacto").addEventListener("submit", (e) => {
    e.preventDefault();
    mostrarToast("Mensaje enviado. Te contactaremos pronto (demostración).");
    e.target.reset();
  });

  document.getElementById("btn-suscribir").addEventListener("click", () => {
    mostrarToast("Suscripción registrada (demostración).");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { cerrarFicha(); cerrarCarrito(); cerrarMenuMovil(); }
  });

  /* ============ INICIALIZACIÓN ============ */
  renderFiltrosAnimales();
  renderAnimales();
  renderFiltrosProductos();
  renderProductos();
  renderPromociones();
  actualizarConteoFavoritos();
  actualizarConteoCarrito();
})();
