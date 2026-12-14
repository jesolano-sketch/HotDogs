// inicialiar para los iconos de lucide //
         // testimonio activo del carrusel

document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});
  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');

// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');

/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');

  if (!toggleButton || !toggleText || !toggleIcon) return;

  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );

  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶️';
}

/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}

/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;

  video.pause();

  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }

  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}

// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');

  if (!video) return;

  // Estado inicial del botón.
  updateVideoButton(card, false);

  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });

  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });

  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }

  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});


// Menu de Hot Dogs //

const menuHotDogs = [
    {
      id: 1,
      nombre: "HotDog Clasico",
      categoria: "HotDog Individuales",
      image: "img/HotDog1.png",
      etiqueta: "HotDog Clasico",
      descripcion: "Carne artesanal a la parrilla, chile, cebolla y salsa de la casa.",
      precio: 145
    },
    {
      id: 2,
      nombre: "Pepinillo & Tocino",
      categoria: "HotDog Individuales",
      image: "img/HotDog2.png",
      etiqueta: "HotDog Pepinillos",
      descripcion: "Doble carne jugosa, tocino crujiente, cebolla tostada y pan brioche.",
      precio: 185
    },
    {
      id: 3,
      nombre: "Doble queso y chile",
      categoria: "HotDog Individuales",
      image: "img/HotDog3.png",
      etiqueta: "HotDog Doble Queso",
      descripcion: "Salchicha americana, doble queso, salsa tártara, pimineto y queso rallado.",
      precio: 115
    },
    {
      id: 4,
      nombre: "HotDog cebolla y jitomate",
      categoria: "HotDog Individuales",
      image: "img/HotDog4.png",
      etiqueta: "HotDog Cebolla y Jitomate",
      descripcion: "Salchicha polaca, cebolla caramelizada y jitomate cherry.",
      precio: 130
    },
    {
      id: 5,
      nombre: "HotDog cebollin",
      categoria: "HotDog Individuales",
      image: "img/HotDog5.png",
      etiqueta: "HotDog Cebollin",
      descripcion: "Crujientes cebollas doradas con sal de mar y cebollin de ajo rostizado.",
      precio: 90
    },
    {
      id: 6,
      nombre: "HotDog aros de cebolla y tocino",
      categoria: "HotDog Individuales",
      image: "img/HotDog6.png",
      etiqueta: "HotDog Aros de Cebolla y Tocino",
      descripcion: "Orden de HotDog servidos con aderezo chipotle tocino y piña .",
      precio: 130
    },
    {
      id: 7,
      nombre: "HotDog y papas",
      categoria: "Combo Individual",
      image: "img/HotDog10.png",
      etiqueta: "HotDog y papas",
      descripcion: "Hot dog con papas fritas, y un aderezo preparado al momento.",
      precio: 150
    },
    {
      id: 8,
      nombre: "HotDog y refresco",
      categoria: "Combo Individual",
      image: "img/HotDog11.png",
      etiqueta: "HotDog y refresco",
      descripcion: "Helado refresco de tu preferencia acompañado con un hotDog Clasico.",
      precio: 140
    },
    {
      id: 9,
      nombre: "HotDog, refresco y papas",
      categoria: "Combo Individual",
      image: "img/HotDog12.png",
      etiqueta: "HotDog, refresco y papas",
      descripcion: "Helado refresco a tu gusto acompañada de papas y un HotDog clkasico.",
      precio: 160
    },
    {
      id: 10,
      nombre: "HotDog y papas Jumbo",
      categoria: "Combo Individual",
      image: "img/HotDog13.png",
      etiqueta: "HotyDog y papas Jumbo",
      descripcion: "Papas extra grandes acompañadas de un HotDog clasico Jumbo.",
      precio: 160
    },
    {
      id: 11,
      nombre: "HotDog  y refresco Jumbo",
      categoria: "Combo Individual",
      image: "img/HotDog14.png",
      etiqueta: "HotDog  y refresco Jumbo",
      descripcion: "Helado refresco jumbo acompañado de un HotDog con pan de ajo.",
      precio: 170
    },
    {
      id: 12,
      nombre: "HotDog Chipotle",
      categoria: "Combo Individual",
      image: "img/HotDog15.png",
      etiqueta: "HotDog Chipotle",
      descripcion: "Con cebolla caramelizada, adereso especial de chipotle y una salchicha única.",
      precio: 120
    },
    {
      id: 13,
      nombre: "HotDog Guacamole",
      categoria: "Combo familiar",
      image: "img/HotDog7.png",
      etiqueta: "HotDog Guacamole",
      descripcion: "Hot dog con guacamole y jalapeño, una cremosidad preparada al momento.",
      precio: 140
    },
    {
      id: 14,
      nombre: "HotDog tocino aderezo",
      categoria: "Combo familiar",
      image: "img/HotDog8.png",
      etiqueta: "HotDog tocino aderezo",
      descripcion: "HotDog bañado con 3 de nuestros aderezos especiales y tocino crujiente",
      precio: 140
    },
    {
      id: 15,
      nombre: "HotDog jalapeño",
      categoria: "Combo familiar",
      image: "img/HotDog9.png",
      etiqueta: "HotDog jalapeño",
      descripcion: "Con jitomate, pepinillos y jalapeño, lo mas fresco de la casa",
      precio: 130
    },
    {
      id: 16,
      nombre: "Combo 4pz",
      categoria: "Combo familiar",
      image: "img/HotDog16.png",
      etiqueta: "Combo 4pz",
      descripcion: "Ideal para una familia de 4 personas, incluye 4 HotDogs de tu elección y 4 refrescos.",
      precio: 590
    },
    {
      id: 17,
      nombre: "Combo 8pz",
      categoria: "Combo familiar",
      image: "img/HotDog17.png",
      etiqueta: "Combo 8pz",
      descripcion: "Ideal para una familia de 8 personas, incluye 8 HotDogs de tu elección y 8 refrescos.",
      precio: 1180
    },
    {
      id: 18,
      nombre: "Combo 12pz",
      categoria: "Combo familiar",
      image: "img/HotDog18.png",
      etiqueta: "Combo 12pz",
      descripcion: "Ideal para una familia de 12 personas, incluye 12 HotDogs de tu elección y 12 refrescos.",
      precio: 1770
    }
  ];

//

// Filtro para seleccionar los alimentos, productos, etc

const gridProductos = document.getElementById("HotDog-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-HotDog");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? menuHotDogs
      : menuHotDogs.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/HotDog5.png";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = menuHotDogs.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/HotDog5.png",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    alert(`¡Gracias por tu pedido en La Toña! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);




