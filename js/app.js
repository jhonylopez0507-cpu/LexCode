/* =========================================================
   La tienda: estado, pantallas y eventos.
   1. Estado (lo que se recuerda)
   2. Ayudas para el DOM
   3. Pintar cada pantalla
   4. Acciones del usuario
   5. Eventos y arranque

   Lo que está a la venta se cobra en Payhip (enlacePago).
   El carrito, el pago y la biblioteca son de PRUEBA y están
   ocultos con CARRITO_ACTIVO, en js/datos.js.
   ========================================================= */

'use strict';

/* ---------- 1. Estado ---------- */
const CLAVE = 'delclicalafirma.v1';
const porId = new Map(PRODUCTOS.map((producto) => [producto.id, producto]));

const estado = cargarEstado();
const filtros = filtrosIniciales();

function filtrosIniciales() {
  return { texto: '', orden: 'recomendados', maximo: 300, mexico: false, entidades: false, word: false, hoy: false };
}

// Lee lo guardado en el navegador y descarta lo que ya no exista
function cargarEstado() {
  const vacio = { carrito: [], favoritos: [], compras: [], suscripcion: null, pago: null };
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (!guardado) return vacio;
    const validos = (lista) => (Array.isArray(lista) ? lista.filter((id) => porId.has(id)) : []);
    const pago = guardado.pago && validos(guardado.pago.ids).length ? { ...guardado.pago, ids: validos(guardado.pago.ids) } : null;
    return {
      carrito: validos(guardado.carrito).filter((id) => !porId.get(id).enPreparacion && !porId.get(id).enlacePago),
      favoritos: validos(guardado.favoritos),
      compras: Array.isArray(guardado.compras) ? guardado.compras.filter((c) => c && porId.has(c.id)) : [],
      suscripcion: guardado.suscripcion || null,
      pago,
    };
  } catch (error) {
    return vacio; // navegador sin almacenamiento: la tienda funciona igual
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch (error) {
    // Si el navegador no deja guardar, seguimos sin recordar
  }
}

/* ---------- 2. Ayudas para el DOM ---------- */
const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

const copiarPlantilla = (id) => $(`#${id}`).content.cloneNode(true);
const portadaDe = (producto) => `images/portadas/${producto.id}.webp`;
const mostrar = (elemento, visible) => { elemento.hidden = !visible; };

function crear(etiqueta, clase = '', texto = '') {
  const elemento = document.createElement(etiqueta);
  if (clase) elemento.className = clase;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function icono(nombre) {
  const espacio = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(espacio, 'svg');
  const uso = document.createElementNS(espacio, 'use');
  svg.setAttribute('class', 'icono');
  svg.setAttribute('aria-hidden', 'true');
  uso.setAttribute('href', `#i-${nombre}`);
  svg.append(uso);
  return svg;
}

// Crea un botón con su acción. "foco" sirve para no perder el teclado al repintar
function crearBoton({ clase, texto = '', simbolo, accion, id, etiqueta, foco }) {
  const boton = crear('button', clase);
  boton.type = 'button';
  boton.dataset.accion = accion;
  if (id) boton.dataset.id = id;
  if (etiqueta) boton.setAttribute('aria-label', etiqueta);
  if (foco) boton.dataset.foco = `${foco}:${id}`;
  if (simbolo) boton.append(icono(simbolo));
  if (texto) boton.append(texto);
  return boton;
}

let temporizador;
function avisar(mensaje) {
  const caja = $('#notificacion');
  caja.textContent = mensaje;
  caja.classList.add('notificacion--visible');
  clearTimeout(temporizador);
  temporizador = setTimeout(() => caja.classList.remove('notificacion--visible'), 4000);
}

// Descripción corta: "Contrato, CDMX y Edomex" o "Ebook en PDF"
function tipoDe(producto) {
  if (!producto.aplica) return `${producto.tipo} en ${producto.formato}`;
  return `${producto.tipo}, ${producto.aplica === DOS_ENTIDADES ? 'CDMX y Edomex' : 'todo México'}`;
}

const precioDe = (producto) => (producto.enPreparacion ? 'Próximamente' : formatoPeso(producto.precio));
const total = (ids) => ids.reduce((suma, id) => suma + porId.get(id).precio, 0);
const enCategoria = (categoria) => PRODUCTOS.filter((p) => categoria === 'todo' || p.categorias.includes(categoria));

/* ---------- 3. Pintar cada pantalla ---------- */
const TITULOS = {
  inicio: 'Inicio', tienda: 'Tienda', categoria: 'Categoría', producto: 'Producto', carrito: 'Carrito',
  pago: 'Pago', listo: 'Tu compra', favoritos: 'Favoritos', autor: 'Autor', nosotros: 'Nosotros',
  suscripcion: 'Suscripción', biblioteca: 'Mi biblioteca', legal: 'Avisos legales',
};

// La dirección manda: "#producto-web" es la pantalla "producto" del id "web"
function leerRuta() {
  const [vista, dato = ''] = location.hash.slice(1).split('-');
  if (!TITULOS[vista]) return { vista: 'inicio', dato: '' };
  if (vista === 'producto' && !porId.has(dato)) return { vista: 'tienda', dato: '' };
  if (vista === 'categoria' && !CATEGORIAS[dato]) return { vista: 'tienda', dato: '' };
  if (!CARRITO_ACTIVO && ['carrito', 'pago', 'listo', 'biblioteca'].includes(vista)) return { vista: 'tienda', dato: '' };
  return { vista, dato };
}

function crearTarjeta(producto) {
  const tarjeta = $('article', copiarPlantilla('plantilla-tarjeta'));
  const enlace = `#producto-${producto.id}`;

  $('.tarjeta__portada', tarjeta).href = enlace;
  $('img', tarjeta).src = portadaDe(producto);
  $('.tarjeta__tipo', tarjeta).textContent = tipoDe(producto);
  const titulo = $('.tarjeta__titulo a', tarjeta);
  titulo.textContent = producto.titulo;
  titulo.href = enlace;
  $('.tarjeta__precio', tarjeta).textContent = precioDe(producto);

  const favorito = $('.tarjeta__favorito', tarjeta);
  const esFavorito = estado.favoritos.includes(producto.id);
  favorito.dataset.id = producto.id;
  favorito.dataset.foco = `favorito:${producto.id}`;
  favorito.setAttribute('aria-pressed', esFavorito);
  favorito.setAttribute('aria-label', `Favorito: ${producto.titulo}`);

  const pie = $('.tarjeta__pie', tarjeta);
  tarjeta.classList.toggle('tarjeta--boton', Boolean(producto.enPreparacion || producto.enlacePago));
  if (producto.enPreparacion) {
    pie.append(crearAviso(producto, 'boton boton--borde boton--chico'));
  } else if (producto.enlacePago) {
    pie.append(crearEnlacePago(producto, {
      clase: 'boton boton--chico', texto: 'Comprar', id: producto.id, foco: 'principal',
      etiqueta: `Comprar: ${producto.titulo}`,
    }));
  } else if (estado.carrito.includes(producto.id)) {
    pie.append(crearBoton({
      clase: 'boton-icono boton-icono--verde', simbolo: 'ok', accion: 'ver-carrito', id: producto.id, foco: 'principal',
      etiqueta: `${producto.titulo} ya está en tu carrito. Ver carrito`,
    }));
  } else {
    pie.append(crearBoton({
      clase: 'boton-icono boton-icono--lleno', simbolo: 'carrito', accion: 'agregar', id: producto.id, foco: 'principal',
      etiqueta: `Agregar al carrito: ${producto.titulo}`,
    }));
  }
  return tarjeta;
}

// Botón que lleva a la página de pago real del producto
function crearEnlacePago(producto, opciones) {
  const boton = crearBoton(opciones);
  const enlace = crear('a', boton.className);
  enlace.append(...boton.childNodes);
  Object.assign(enlace.dataset, boton.dataset);
  delete enlace.dataset.accion;
  if (opciones.etiqueta) enlace.setAttribute('aria-label', opciones.etiqueta);
  enlace.href = producto.enlacePago;
  return enlace;
}

// Botón que abre un correo ya escrito para pedir aviso de un producto
const enlaceCorreo = (asunto) => `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}`;

function crearAviso(producto, clase) {
  const enlace = crear('a', clase, 'Avísame');
  enlace.href = enlaceCorreo(`Avísame cuando salga: ${producto.titulo}`);
  enlace.dataset.avisar = '';
  enlace.setAttribute('aria-label', `Avísame por correo cuando salga: ${producto.titulo}`);
  return enlace;
}

function pintarTarjetas(contenedor, productos) {
  contenedor.replaceChildren(...productos.map(crearTarjeta));
}

// Renglón con portada y texto: carrito, favoritos, biblioteca y confirmación
function crearRenglon(producto, { detalle = tipoDe(producto), precio = '', acciones = [], espera = false } = {}) {
  const renglon = $('li', copiarPlantilla('plantilla-renglon'));
  $('.renglon__portada', renglon).src = portadaDe(producto);
  const titulo = $('.renglon__titulo', renglon);
  titulo.textContent = producto.titulo;
  titulo.href = `#producto-${producto.id}`;
  const linea = $('.renglon__detalle', renglon);
  linea.textContent = detalle;
  linea.classList.toggle('renglon__detalle--espera', espera);
  $('.renglon__precio', renglon).textContent = precio;
  $('.renglon__acciones', renglon).append(...acciones);
  return renglon;
}

const botonDescargar = (producto) => crearBoton({
  clase: 'boton boton--borde boton--chico', simbolo: 'baja', texto: 'Descargar',
  accion: 'descargar', id: producto.id, etiqueta: `Descargar ${producto.titulo}`,
});

/* Hoja de contrato de arrendamiento: la cantidad en letra se escribe sola */
function crearMuestraRenta() {
  const muestra = copiarPlantilla('plantilla-renta');
  const monto = $('.hoja__monto', muestra);
  const cifra = $('.hoja__cifra', muestra);
  const letra = $('.hoja__letra', muestra);

  const escribir = () => {
    const numero = Number(monto.value.replace(/\D/g, '').slice(0, 7));
    cifra.textContent = `${formatoPeso(numero)}.00`;
    letra.textContent = cantidadEnLetra(numero);
  };
  monto.addEventListener('input', escribir);
  monto.addEventListener('change', () => {
    monto.value = Number(monto.value.replace(/\D/g, '').slice(0, 7)).toLocaleString('es-MX');
  });
  escribir();
  return muestra;
}

/* Muestra de la página de producto, según el tipo */
function crearMuestra(producto) {
  if (producto.id === 'renta') return crearMuestraRenta();

  if (producto.id === 'web') {
    const muestra = copiarPlantilla('plantilla-muestra-web');
    const parrafos = $$('[data-codigo]', muestra);
    $$('input[name="codigo"]', muestra).forEach((opcion) => {
      opcion.addEventListener('change', () => {
        parrafos.forEach((p) => mostrar(p, p.dataset.codigo === opcion.value));
      });
    });
    return muestra;
  }

  const mesa = crear('div', 'mesa');
  const hoja = crear('article', 'hoja');
  mesa.append(hoja);

  if (producto.muestra) {
    const clausula = crear('p');
    clausula.append(crear('strong', '', `${producto.muestra[0]} `), producto.muestra[1]);
    hoja.append(
      crear('h3', 'hoja__titulo', producto.titulo),
      clausula,
      crear('p', 'hoja__aviso', 'Una cláusula de muestra. El resto viene en tu archivo.'),
    );
    return mesa;
  }

  const esCompendio = producto.tipo === 'Compendio';
  const encabezado = esCompendio ? producto.titulo : (producto.enPreparacion ? 'Lo que va a traer' : 'Índice');
  const lista = crear(esCompendio ? 'ul' : 'ol', esCompendio ? 'hoja__leyes' : 'hoja__indice');
  producto.partes.forEach(([corto, largo]) => {
    const renglon = crear('li');
    if (esCompendio) renglon.append(crear('span', '', largo), crear('b', '', corto));
    else renglon.append(crear('b', '', corto), crear('span', '', largo));
    lista.append(renglon);
  });
  hoja.append(crear('h3', 'hoja__titulo', encabezado), lista);
  return mesa;
}

/* Los contratos también enseñan cuatro páginas del ejemplo lleno */
function crearInterior(producto) {
  const foto = crear('img', 'interior');
  Object.assign(foto, {
    src: `images/dentro/${producto.id}.webp`,
    alt: `Cuatro páginas de "${producto.titulo}", llenas con datos inventados`,
    width: 1200, height: 1600, loading: 'lazy',
  });
  return foto;
}

function detallesDe(producto) {
  const unidades = { Ebook: 'capítulos', Compendio: 'leyes' };
  const unidad = unidades[producto.tipo];
  return [
    ['Formato', producto.formato],
    ['Contiene', producto.contiene || (unidad ? `${producto.partes.length} ${unidad}` : '')],
    ['Aplica en', producto.aplica],
    ['Base legal', producto.ley],
    ['Páginas', producto.paginas],
    ['Edición', producto.enPreparacion ? 'Próximamente' : producto.edicion],
    ['Idioma', 'Español'],
  ].filter(([, valor]) => valor); // solo se muestra lo que ya se sabe
}

const lineas = (pares) => pares.map(([titulo, texto]) => {
  const renglon = crear('li');
  renglon.append(crear('strong', '', titulo), crear('br'), texto);
  return renglon;
});

let productoEnPantalla = '';

function pintarProducto(id) {
  const producto = porId.get(id);
  const categoria = producto.categorias[0];

  const miga = $('#miga-producto-categoria');
  miga.textContent = CATEGORIAS[categoria].titulo;
  miga.href = `#categoria-${categoria}`;
  $('#miga-producto').textContent = producto.titulo;

  const imagen = $('#producto-imagen');
  imagen.src = portadaDe(producto);
  imagen.alt = `Portada de ${producto.titulo}`;
  $('#producto-tipo').textContent = tipoDe(producto);
  $('#producto-titulo').textContent = producto.titulo;
  $('#producto-precio').textContent = precioDe(producto);
  $('#producto-descripcion').textContent = producto.descripcion;

  // Botones principales según el estado del producto
  const acciones = [];
  const datos = { id, foco: 'principal' };
  if (producto.enPreparacion) {
    acciones.push(crearAviso(producto, 'boton'));
  } else if (producto.enlacePago) {
    acciones.push(crearEnlacePago(producto, { clase: 'boton', simbolo: 'carrito', texto: 'Comprar ahora', ...datos }));
  } else if (estado.carrito.includes(id)) {
    acciones.push(
      crearBoton({ clase: 'boton boton--verde', simbolo: 'ok', accion: 'ver-carrito', texto: 'Ver en el carrito', ...datos }),
      crearBoton({ clase: 'boton boton--borde', accion: 'comprar', texto: 'Ir a pagar', id }),
    );
  } else {
    acciones.push(
      crearBoton({ clase: 'boton', simbolo: 'carrito', accion: 'agregar', texto: 'Agregar al carrito', ...datos }),
      crearBoton({ clase: 'boton boton--borde', accion: 'comprar', texto: 'Comprar ahora', id }),
    );
  }
  $('#producto-acciones').replaceChildren(...acciones);
  mostrar($('#producto-pago-real'), Boolean(producto.enlacePago));

  const favorito = $('#producto-favorito');
  const esFavorito = estado.favoritos.includes(id);
  favorito.dataset.id = id;
  favorito.dataset.foco = `favorito:${id}`;
  favorito.setAttribute('aria-pressed', esFavorito);
  $('span', favorito).textContent = esFavorito ? 'En tus favoritos' : 'Guardar en favoritos';

  mostrar($('#producto-comprado'), CARRITO_ACTIVO && estado.compras.some((c) => c.id === id && c.confirmado));
  mostrar($('#producto-en-suscripcion'), CARRITO_ACTIVO && producto.tipo !== 'Ebook' && !producto.enPreparacion);

  $('#producto-detalles').replaceChildren(...detallesDe(producto).map(([nombre, valor]) => {
    const renglon = crear('div', 'datos__renglon');
    renglon.append(crear('dt', '', nombre), crear('dd', '', valor));
    return renglon;
  }));

  // Lo que no cambia al agregar al carrito solo se pinta al cambiar de producto
  if (productoEnPantalla === id) return;
  productoEnPantalla = id;

  const esContrato = categoria === 'contratos';
  const hoja = crear('div');
  hoja.append(crearMuestra(producto));
  $('#producto-muestra').replaceChildren(hoja, ...(esContrato ? [crearInterior(producto)] : []));
  $('#producto-muestra').classList.toggle('muestra--doble', esContrato);

  mostrar($('#producto-contrato'), esContrato);
  if (esContrato) {
    $('#producto-partes').replaceChildren(...lineas(producto.partes));
    mostrar($('#producto-base'), Boolean(producto.articulos));
    $('#producto-ley').textContent = producto.ley;
    $('#producto-articulos').replaceChildren(...lineas(producto.articulos || []));
    $('#producto-archivos').replaceChildren(...lineas(producto.archivos || ARCHIVOS_CONTRATO));
  }

  const parecidos = PRODUCTOS.filter((otro) => otro.id !== id && otro.categorias.some((c) => producto.categorias.includes(c)));
  pintarTarjetas($('#producto-relacionados'), parecidos.slice(0, 5));
}

function filtrar(categoria) {
  const palabras = sinAcentos(filtros.texto.trim()).split(/\s+/).filter(Boolean);
  const lista = enCategoria(categoria).filter((p) => {
    const texto = sinAcentos([p.titulo, p.tipo, p.descripcion, p.aplica || '', p.ley || '', ...p.partes.flat()].join(' '));
    const porLugar = !(filtros.mexico || filtros.entidades)
      || (filtros.mexico && p.aplica === 'Todo México')
      || (filtros.entidades && p.aplica === DOS_ENTIDADES);
    return palabras.every((palabra) => texto.includes(palabra))
      && p.precio <= filtros.maximo
      && porLugar
      && (!filtros.word || p.formato.includes('Word'))
      && (!filtros.hoy || !p.enPreparacion);
  });

  const ordenes = {
    menor: (a, b) => a.precio - b.precio,
    mayor: (a, b) => b.precio - a.precio,
    az: (a, b) => a.titulo.localeCompare(b.titulo, 'es'),
  };
  if (ordenes[filtros.orden]) lista.sort(ordenes[filtros.orden]);
  return lista;
}

function pintarCatalogo({ vista, dato }) {
  const categoria = vista === 'categoria' ? dato : 'todo';
  const info = CATEGORIAS[categoria];
  const texto = filtros.texto.trim();

  mostrar($('#cabecera-categoria'), vista === 'categoria');
  mostrar($('#titulo-tienda'), vista === 'tienda');
  $('#titulo-tienda').textContent = texto ? `Resultados de “${texto}”` : info.titulo;
  $('#titulo-categoria').textContent = info.titulo;
  $('#miga-categoria').textContent = info.titulo;
  $('#intro-categoria').textContent = info.intro;

  $('#lista-categorias').replaceChildren(...Object.keys(CATEGORIAS).map((clave) => {
    const renglon = crear('li');
    const enlace = crear('a');
    enlace.href = clave === 'todo' ? '#tienda' : `#categoria-${clave}`;
    if (clave === categoria) enlace.setAttribute('aria-current', 'page');
    enlace.append(crear('span', '', CATEGORIAS[clave].titulo), crear('span', '', String(enCategoria(clave).length)));
    renglon.append(enlace);
    return renglon;
  }));

  const lista = filtrar(categoria);
  pintarTarjetas($('#lista-productos'), lista);
  $('#cuenta-resultados').textContent = lista.length === 1 ? '1 archivo' : `${lista.length} archivos`;
  mostrar($('#sin-resultados'), lista.length === 0);
  $('#precio-maximo').textContent = `Hasta ${formatoPeso(filtros.maximo)}`;
}

function pintarCarrito() {
  const ids = estado.carrito;
  mostrar($('#carrito-vacio'), ids.length === 0);
  mostrar($('#carrito-lleno'), ids.length > 0);
  if (!ids.length) return;

  $('#carrito-lista').replaceChildren(...ids.map((id) => {
    const producto = porId.get(id);
    return crearRenglon(producto, {
      precio: formatoPeso(producto.precio),
      acciones: [crearBoton({ clase: 'boton-icono', simbolo: 'equis', accion: 'quitar', id, etiqueta: `Quitar: ${producto.titulo}` })],
    });
  }));

  const cuantos = ids.length === 1 ? '1 archivo' : `${ids.length} archivos`;
  $('#carrito-cuenta').textContent = cuantos;
  $('#carrito-subtotal').textContent = `${formatoPeso(total(ids))}.00`;
  $('#carrito-total').textContent = `${formatoPeso(total(ids))}.00`;

  const enSuscripcion = ids.filter((id) => porId.get(id).tipo !== 'Ebook').length;
  mostrar($('#carrito-sugerencia'), enSuscripcion > 0 && !estado.suscripcion);
  $('#carrito-sugerencia p').textContent = enSuscripcion === 1
    ? `Uno de tus archivos viene en la suscripción de $${PRECIO_SUSCRIPCION} al mes.`
    : `${enSuscripcion} de tus archivos vienen en la suscripción de $${PRECIO_SUSCRIPCION} al mes.`;
}

function textoDelBotonPagar() {
  const metodo = $('#formulario-pago').elements.metodo.value;
  if (metodo === 'oxxo') return 'Generar ficha de OXXO';
  if (metodo === 'spei') return 'Ver datos para transferir';
  return `Pagar ${formatoPeso(total(estado.carrito))}.00`;
}

function pintarPago() {
  const ids = estado.carrito;
  mostrar($('#pago-vacio'), ids.length === 0);
  mostrar($('#formulario-pago'), ids.length > 0);
  if (!ids.length) return;

  $('#pago-lista').replaceChildren(...ids.map((id) => {
    const producto = porId.get(id);
    const renglon = crear('li');
    const imagen = crear('img');
    imagen.src = portadaDe(producto);
    imagen.alt = '';
    renglon.append(imagen, crear('span', '', producto.titulo), crear('span', '', formatoPeso(producto.precio)));
    return renglon;
  }));
  $('#pago-total').textContent = `${formatoPeso(total(ids))}.00`;
  $('#boton-pagar').textContent = textoDelBotonPagar();
}

function pintarListo() {
  const pago = estado.pago;
  mostrar($('#listo-vacio'), !pago);
  mostrar($('#listo-contenido'), Boolean(pago));
  if (!pago) return;

  const pantalla = pago.confirmado ? 'descargas' : pago.metodo;
  ['descargas', 'oxxo', 'spei'].forEach((nombre) => mostrar($(`#listo-${nombre}`), nombre === pantalla));

  $$('[data-correo]').forEach((hueco) => { hueco.textContent = pago.correo; });
  $$('[data-total]').forEach((hueco) => { hueco.textContent = `${formatoPeso(pago.total)}.00`; });
  $('#barras').setAttribute('d', trazoDeBarras());
  $('#listo-lista').replaceChildren(...pago.ids.map((id) => crearRenglon(porId.get(id), { acciones: [botonDescargar(porId.get(id))] })));
}

function pintarFavoritos() {
  mostrar($('#favoritos-vacio'), estado.favoritos.length === 0);
  mostrar($('#favoritos-lista'), estado.favoritos.length > 0);

  $('#favoritos-lista').replaceChildren(...estado.favoritos.map((id) => {
    const producto = porId.get(id);
    const clase = 'boton boton--chico';
    let principal;
    if (producto.enPreparacion) {
      principal = crearAviso(producto, `${clase} boton--borde`);
    } else if (producto.enlacePago) {
      principal = crearEnlacePago(producto, { clase, id, foco: 'principal', texto: 'Comprar', etiqueta: `Comprar: ${producto.titulo}` });
    } else if (estado.carrito.includes(id)) {
      principal = crearBoton({ clase: `${clase} boton--verde`, accion: 'ver-carrito', id, foco: 'principal', texto: 'En el carrito' });
    } else {
      principal = crearBoton({ clase, accion: 'agregar', id, foco: 'principal', texto: 'Agregar', etiqueta: `Agregar al carrito: ${producto.titulo}` });
    }
    const quitar = crearBoton({ clase: 'boton-icono', simbolo: 'corazon', accion: 'favorito', id, etiqueta: `Quitar de favoritos: ${producto.titulo}` });
    quitar.setAttribute('aria-pressed', 'true');
    return crearRenglon(producto, { precio: precioDe(producto), acciones: [principal, quitar] });
  }));
}

function pintarSuscripcion() {
  mostrar($('#plan-proximamente'), !CARRITO_ACTIVO);
  mostrar($('#plan-alta'), CARRITO_ACTIVO && !estado.suscripcion);
  mostrar($('#plan-activo'), CARRITO_ACTIVO && Boolean(estado.suscripcion));
}

function pintarBiblioteca() {
  const suscrito = Boolean(estado.suscripcion);
  const compras = estado.compras;

  mostrar($('#biblioteca-vacia'), !compras.length && !suscrito);
  mostrar($('#biblioteca-novedad'), suscrito);
  mostrar($('#biblioteca-compras'), compras.length > 0);
  mostrar($('#sin-suscripcion'), !suscrito);
  $$('[data-solo-suscripcion]').forEach((bloque) => mostrar(bloque, suscrito));

  $('#compras-lista').replaceChildren(...compras.map(({ id, confirmado }) => {
    const producto = porId.get(id);
    return crearRenglon(producto, {
      detalle: confirmado ? producto.formato : 'Esperando tu pago',
      espera: !confirmado,
      acciones: confirmado ? [botonDescargar(producto)] : [],
    });
  }));

  if (!suscrito) return;

  const contratos = PRODUCTOS.filter((p) => p.categorias[0] === 'contratos');
  const compendios = PRODUCTOS.filter((p) => p.tipo === 'Compendio');
  $('#sus-contratos').replaceChildren(...contratos.map((p) => crearRenglon(p, {
    detalle: p.id === 'renta' ? 'Versión 2' : 'Versión 1', acciones: [botonDescargar(p)],
  })));
  $('#sus-compendios').replaceChildren(...compendios.map((p) => crearRenglon(p, {
    detalle: `${p.partes.length} leyes`, acciones: [botonDescargar(p)],
  })));

  const cobro = sumarUnMes(new Date(estado.suscripcion.desde));
  const aviso = new Date(cobro);
  aviso.setDate(aviso.getDate() - 5);
  $('#fecha-aviso').textContent = fechaLarga(aviso);
  $('#fecha-cobro').textContent = fechaLarga(cobro);
}

function pintarContadores() {
  [['favoritos', estado.favoritos], ['carrito', estado.carrito]].forEach(([nombre, lista]) => {
    const contador = $(`#contador-${nombre}`);
    contador.textContent = lista.length;
    mostrar(contador, lista.length > 0);
  });
}

function marcarMenu({ vista, dato }) {
  const actual = vista === 'categoria' ? `#categoria-${dato}` : vista === 'autor' ? '#nosotros' : `#${vista}`;
  $$('.menu__enlace').forEach((enlace) => {
    if (enlace.getAttribute('href') === actual) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  });
}

// Pinta la pantalla actual. "cambio" es true cuando se llega desde otra pantalla
function pintar({ cambio = false } = {}) {
  const ruta = leerRuta();
  const enFoco = document.activeElement && document.activeElement.dataset.foco;

  $$('.vista').forEach((seccion) => mostrar(seccion, seccion.dataset.vista.split(' ').includes(ruta.vista)));

  const pintores = {
    inicio: () => pintarTarjetas($('#inicio-destacados'), ['claude', 'abogados', 'primera', 'freelance', 'renta'].map((id) => porId.get(id))),
    tienda: () => pintarCatalogo(ruta),
    categoria: () => pintarCatalogo(ruta),
    producto: () => pintarProducto(ruta.dato),
    carrito: pintarCarrito,
    pago: pintarPago,
    listo: pintarListo,
    favoritos: pintarFavoritos,
    autor: () => pintarTarjetas($('#autor-libros'), ['claude', 'abogados', 'primera', 'freelance'].map((id) => porId.get(id))),
    suscripcion: pintarSuscripcion,
    biblioteca: pintarBiblioteca,
  };
  if (pintores[ruta.vista]) pintores[ruta.vista]();

  pintarContadores();
  marcarMenu(ruta);

  const nombre = ruta.vista === 'producto' ? porId.get(ruta.dato).titulo
    : ruta.vista === 'categoria' ? CATEGORIAS[ruta.dato].titulo
      : TITULOS[ruta.vista];
  document.title = `${nombre} | Del Clic a la Firma`;

  if (cambio) {
    window.scrollTo(0, 0);
    const vista = $('.vista:not([hidden])');
    const titulo = $$('h1', vista).find((h) => h.offsetParent !== null);
    if (titulo && document.activeElement !== $('#busqueda')) titulo.focus({ preventScroll: true });
    if (ruta.vista === 'legal' && ruta.dato) {
      const apartado = $(`#legal-${ruta.dato}`);
      if (apartado) apartado.scrollIntoView();
    }
  } else if (enFoco) {
    const mismo = $(`.vista:not([hidden]) [data-foco="${enFoco}"]`);
    if (mismo) mismo.focus({ preventScroll: true });
  }
}

/* ---------- 4. Acciones del usuario ---------- */
function irA(destino) {
  if (location.hash === destino) pintar({ cambio: true });
  else location.hash = destino;
}

function alternar(lista, id) {
  return lista.includes(id) ? lista.filter((otro) => otro !== id) : [...lista, id];
}

function agregar(id) {
  const producto = porId.get(id);
  if (producto.enPreparacion || producto.enlacePago || estado.carrito.includes(id)) return;
  estado.carrito.push(id);
  avisar(`Agregado al carrito: ${producto.titulo}`);
}

// Crea un archivo de texto de ejemplo. En la tienda real aquí va tu archivo protegido
function descargarMuestra(nombre, texto) {
  const direccion = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }));
  const enlace = crear('a');
  enlace.href = direccion;
  enlace.download = nombre;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(direccion), 1000);
  avisar('Archivo de muestra. Si no se descarga, tu vista previa lo bloquea.');
}

function quitarFiltros() {
  Object.assign(filtros, filtrosIniciales());
  $('#busqueda').value = '';
  $('#filtro-precio').value = filtros.maximo;
  $('#orden').value = filtros.orden;
  ['mexico', 'entidades', 'word', 'hoy'].forEach((nombre) => { $(`#filtro-${nombre}`).checked = false; });
}

const ACCIONES = {
  agregar,
  quitar: (id) => { estado.carrito = estado.carrito.filter((otro) => otro !== id); },
  favorito: (id) => { estado.favoritos = alternar(estado.favoritos, id); },
  comprar: (id) => { agregar(id); guardar(); irA('#pago'); },
  'ver-carrito': () => irA('#carrito'),
  'quitar-filtros': quitarFiltros,
  'abrir-filtros': (id, boton) => {
    const abierto = $('#panel-filtros').classList.toggle('filtros__panel--abierto');
    boton.setAttribute('aria-expanded', abierto);
  },
  'confirmar-pago': () => {
    estado.pago.confirmado = true;
    estado.compras = estado.compras.map((c) => (estado.pago.ids.includes(c.id) ? { ...c, confirmado: true } : c));
    avisar('Pago de prueba confirmado.');
  },
  'guardar-ficha': () => descargarMuestra('ficha-de-prueba.txt', `FICHA DE PRUEBA. No sirve para pagar.\nImporte: ${formatoPeso(estado.pago.total)}.00`),
  descargar: (id) => descargarMuestra(`muestra-${id}.txt`, `ARCHIVO DE MUESTRA\n${porId.get(id).titulo}\nDel Clic a la Firma`),
  suscribir: () => {
    estado.suscripcion = { desde: new Date().toISOString() };
    $('#acepto').checked = false;
    actualizarBotonSuscribir();
    avisar('Suscripción de prueba activada.');
    guardar();
    irA('#biblioteca');
  },
  'cancelar-suscripcion': () => {
    estado.suscripcion = null;
    avisar('Suscripción cancelada.');
  },
};

function actualizarBotonSuscribir() {
  const aceptado = $('#acepto').checked;
  const boton = $('#boton-suscribir');
  boton.disabled = !aceptado;
  boton.textContent = aceptado ? `Ir a pagar $${PRECIO_SUSCRIPCION}` : 'Marca la casilla para continuar';
}

function marcarError(campo, mensaje) {
  const texto = $(`#error-${campo.id}`);
  campo.setAttribute('aria-invalid', Boolean(mensaje));
  texto.textContent = mensaje;
  mostrar(texto, Boolean(mensaje));
}

// Revisa el formulario y devuelve true si todo está bien
function validarPago(formulario) {
  const { correo, factura, rfc, razon, regimen, cp, cfdi } = formulario.elements;
  rfc.value = rfc.value.toUpperCase().replace(/[\s-]/g, '');

  const revisiones = [
    [correo, esCorreoValido(correo.value.trim()), 'Escribe un correo válido, por ejemplo nombre@correo.com.'],
    [rfc, !factura.checked || esRfcValido(rfc.value), 'Revisa el RFC: 12 o 13 caracteres, sin espacios.'],
    [razon, !factura.checked || razon.value.trim() !== '', 'Escribe el nombre o la razón social.'],
    [regimen, !factura.checked || regimen.value.trim() !== '', 'Escribe tu régimen fiscal.'],
    [cp, !factura.checked || /^\d{5}$/.test(cp.value.trim()), 'El código postal tiene 5 números.'],
    [cfdi, !factura.checked || cfdi.value.trim() !== '', 'Escribe el uso del CFDI.'],
  ];
  revisiones.forEach(([campo, bien, mensaje]) => marcarError(campo, bien ? '' : mensaje));

  const primerError = revisiones.find(([, bien]) => !bien);
  if (primerError) primerError[0].focus();
  return !primerError;
}

function pagar(formulario) {
  if (!estado.carrito.length || !validarPago(formulario)) return;

  const ids = [...estado.carrito];
  const metodo = formulario.elements.metodo.value;
  const confirmado = metodo === 'tarjeta';

  estado.compras = [...estado.compras.filter((c) => !ids.includes(c.id)), ...ids.map((id) => ({ id, confirmado }))];
  estado.pago = { metodo, ids, confirmado, total: total(ids), correo: formulario.elements.correo.value.trim() };
  estado.carrito = [];
  guardar();
  formulario.reset();
  mostrar($('#datos-factura'), false);
  irA('#listo');
}

/* ---------- 5. Eventos y arranque ---------- */
document.addEventListener('click', (evento) => {
  if (evento.target.closest('.salto')) {
    evento.preventDefault();
    $('#contenido').focus();
    return;
  }

  // Al entrar a la tienda o a una categoría desde un enlace, se limpia la búsqueda
  const enlace = evento.target.closest('a[href^="#tienda"], a[href^="#categoria"]');
  if (enlace) {
    filtros.texto = '';
    $('#busqueda').value = '';
    if (enlace.getAttribute('href') === location.hash) pintar({ cambio: true });
    return;
  }

  // Si el equipo no tiene programa de correo, al menos queda la dirección a la vista
  if (evento.target.closest('[data-avisar]')) {
    avisar(`Se abre tu correo. Si no se abre, escribe a ${CORREO}.`);
    return;
  }

  const boton = evento.target.closest('[data-accion]');
  if (!boton) return;
  const accion = ACCIONES[boton.dataset.accion];
  if (!accion) return;
  accion(boton.dataset.id, boton);
  guardar();
  pintar();
});

$('#buscador').addEventListener('submit', (evento) => {
  evento.preventDefault();
  filtros.texto = $('#busqueda').value;
  $('#busqueda').blur();
  irA('#tienda');
});

$('#busqueda').addEventListener('input', (evento) => {
  filtros.texto = evento.target.value;
  const { vista } = leerRuta();
  if (vista === 'categoria') history.replaceState(null, '', '#tienda');
  if (vista === 'tienda' || vista === 'categoria') pintar();
});

// Filtros de la tienda
$('#filtro-precio').addEventListener('input', (evento) => {
  filtros.maximo = Number(evento.target.value);
  pintar();
});
$('#orden').addEventListener('change', (evento) => {
  filtros.orden = evento.target.value;
  pintar();
});
['mexico', 'entidades', 'word', 'hoy'].forEach((nombre) => {
  $(`#filtro-${nombre}`).addEventListener('change', (evento) => {
    filtros[nombre] = evento.target.checked;
    pintar();
  });
});

// Formulario de pago
$('#formulario-pago').addEventListener('submit', (evento) => {
  evento.preventDefault();
  pagar(evento.target);
});
$('#formulario-pago').addEventListener('change', (evento) => {
  if (evento.target.name === 'metodo') $('#boton-pagar').textContent = textoDelBotonPagar();
  if (evento.target.name === 'factura') mostrar($('#datos-factura'), evento.target.checked);
});

$('#acepto').addEventListener('change', actualizarBotonSuscribir);

window.addEventListener('hashchange', () => pintar({ cambio: true }));

// Arranque
$$('[data-solo-prueba]').forEach((elemento) => mostrar(elemento, CARRITO_ACTIVO));
$$('[data-correo-asunto]').forEach((enlace) => { enlace.href = enlaceCorreo(enlace.dataset.correoAsunto); });
$$('[data-cuenta]').forEach((hueco) => {
  const productos = enCategoria(hueco.dataset.cuenta);
  const hayVenta = productos.some((producto) => !producto.enPreparacion);
  hueco.textContent = hayVenta ? `${productos.length} ${hueco.dataset.unidad}` : 'Próximamente';
});
$('#inicio-muestra').append(crearMuestraRenta());
pintar({ cambio: location.hash !== '' });
