/* =========================================================
   Efectos de la página. Va después de app.js y usa sus ayudas.
   1. Cosas que aparecen al bajar
   2. Librero giratorio
   3. Lo que se mueve con la página (cinta, expedientes, abanico)
   4. Mouse: portadas inclinadas, círculo "Ver" y clic
   5. Arranque

   Si se quita este archivo, la tienda funciona igual, sin movimiento.
   Si el equipo pide "menos movimiento", casi todo se queda quieto.
   ========================================================= */

'use strict';

(() => {
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const conMouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pantallaGrande = matchMedia('(min-width: 901px)');

  const limitar = (numero, minimo, maximo) => Math.min(maximo, Math.max(minimo, numero));
  const mezclar = (a, b, parte) => a + (b - a) * parte;
  const suavizar = (t) => t * t * (3 - 2 * t);

  /* ---------- 1. Cosas que aparecen al bajar ---------- */

  // Envuelve cada palabra para que pueda subir desde abajo de su renglón
  function separarPalabras(elemento) {
    [...elemento.childNodes].forEach((nodo) => {
      if (nodo.nodeType === Node.ELEMENT_NODE) {
        separarPalabras(nodo);
        return;
      }
      if (nodo.nodeType !== Node.TEXT_NODE) return;
      // El espacio duro (&nbsp;) no se corta: sus palabras van siempre juntas
      const partes = nodo.textContent.split(/([ \n\t]+)/).filter(Boolean);
      nodo.replaceWith(...partes.map((parte) => {
        if (/^[ \n\t]+$/.test(parte)) return ' ';
        const palabra = crear('span', 'palabra');
        palabra.append(crear('span', '', parte));
        return palabra;
      }));
    });
  }

  // Las palabras del mismo renglón suben juntas
  function numerarRenglones(titulo) {
    let renglon = -1;
    let altura = null;
    $$('.palabra', titulo).forEach((palabra) => {
      if (altura === null || Math.abs(palabra.offsetTop - altura) > 4) {
        renglon += 1;
        altura = palabra.offsetTop;
      }
      palabra.style.setProperty('--renglon', renglon);
    });
  }

  function separarLetras(nombre) {
    let orden = 0;
    [...nombre.children].forEach((parte) => {
      parte.replaceChildren(...[...parte.textContent].map((signo) => {
        const letra = crear('span', 'letra', signo);
        letra.style.setProperty('--orden', orden);
        orden += 1;
        return letra;
      }));
    });
  }

  function prepararApariciones() {
    $$('[data-sube]').forEach((titulo) => {
      separarPalabras(titulo);
      titulo.classList.add('se-separa');
    });
    separarLetras($('.pie__nombre'));

    const vigia = new IntersectionObserver((entradas) => {
      entradas.filter((entrada) => entrada.isIntersecting).forEach(({ target }) => {
        vigia.unobserve(target);
        if (target.matches('[data-sube]')) numerarRenglones(target);
        requestAnimationFrame(() => target.classList.add('se-ve'));
      });
    }, { rootMargin: '0px 0px -9% 0px', threshold: 0.08 });

    $$('[data-sube], [data-aparece], [data-escalera], [data-foto], .pie__marca').forEach((elemento) => vigia.observe(elemento));
  }

  /* ---------- 2. Librero giratorio ---------- */

  // Alto y grosor de cada tomo, en la misma escala. El ancho sale de la portada (3 de ancho por 4 de alto)
  const TOMOS = {
    claude: { alto: 21, grueso: 2.1, color: '#1c1512' },
    abogados: { alto: 21, grueso: 2.5, color: '#1a2c52' },
    primera: { alto: 21.6, grueso: 2.5, color: '#f6be2c' },
    freelance: { alto: 20.5, grueso: 2, color: '#0e3b33' },
    digital: { alto: 22.8, grueso: 4, color: '#651c22' },
    trabajo: { alto: 23.4, grueso: 3.7, color: '#1f3f30' },
    civil: { alto: 24, grueso: 4.4, color: '#1c2540' },
  };
  const CARPETA = { alto: 21.6, grueso: 1.25, color: '#cda56a', carpeta: true };

  // El orden en el librero. Entre libro y libro va un expediente
  const ORDEN = ['claude', 'renta', 'abogados', 'servicios', 'primera', 'nda', 'digital', 'web', 'freelance', 'auto', 'trabajo', 'privacidad', 'civil'];

  const ABIERTO = 17; // grados del tomo que está de frente (de lomo son 90)
  const ESPERA = 4200; // milisegundos que se queda cada libro
  const VUELTA = ORDEN.length;
  const enVuelta = (numero) => ((numero % VUELTA) + VUELTA) % VUELTA;
  const productoEn = (numero) => porId.get(ORDEN[enVuelta(numero)]);

  function crearTomo(id, lugar) {
    const medidas = TOMOS[id] || CARPETA;
    const elemento = crear('div', `tomo${medidas.carpeta ? ' tomo--carpeta' : ''}`);
    elemento.style.setProperty('--color', medidas.color);

    const cara = (clase, imagen) => {
      const lado = crear('div', `tomo__cara ${clase}`);
      if (imagen) {
        const foto = crear('img');
        foto.alt = '';
        foto.draggable = false;
        foto.decoding = 'async';
        foto.dataset.src = imagen;
        lado.append(foto);
      }
      return lado;
    };
    const caras = {
      atras: cara('tomo__atras'),
      frente: cara('tomo__frente', `images/librero/${id}.webp`),
      lomo: cara('tomo__lomo', `images/librero/${id}-lomo.webp`),
    };
    elemento.append(...Object.values(caras));
    return { id, lugar, elemento, caras, ...medidas };
  }

  function cargarFoto(foto) {
    if (!foto.dataset.src) return foto.complete ? Promise.resolve() : foto.decode().catch(() => {});
    foto.src = foto.dataset.src;
    delete foto.dataset.src;
    return foto.decode().catch(() => {});
  }

  function armarLibrero() {
    const librero = $('#librero');
    const escena = $('.librero__escena', librero);
    const riel = $('.librero__riel', librero);
    const ficha = $('.librero__ficha', librero);
    const datos = $('.librero__datos', librero);
    const barra = $('.librero__avance', librero);
    const botonPausa = $('[data-pausa]', librero);

    mostrar(librero, true);
    mostrar($('.portada__foto'), false);
    $('#portada').classList.add('portada--librero');

    const sombraCentro = crear('div', 'librero__sombra librero__sombra--centro');
    riel.append(crear('div', 'librero__sombra librero__sombra--fila'), sombraCentro);

    // Un juego son los 13 tomos. Si la mesa es muy ancha se pone otro para llenarla
    const tomos = [];
    let total = 0;
    function ponerJuego() {
      ORDEN.forEach((id) => {
        const tomo = crearTomo(id, tomos.length);
        tomos.push(tomo);
        riel.append(tomo.elemento);
      });
      total = tomos.length;
    }
    ponerJuego();

    let unidad = 11;
    let posicion = 0; // qué tomo está de frente; con decimales mientras gira
    let destino = 0;
    let giro = null; // el movimiento en curso
    let mirada = 0; // cuánto se inclina el libro hacia el mouse
    let miradaMeta = 0;
    let reloj = 0;
    let pausado = quieto;
    let encima = false;
    let aLaVista = true;

    function medir() {
      const grande = pantallaGrande.matches;
      const base = ficha.offsetHeight + (grande ? 34 : 6);
      const alto = librero.clientHeight - base - (grande ? 44 : 20);
      unidad = Math.max(6, Math.min(alto / 24, librero.clientWidth / (grande ? 40 : 27)));
      librero.style.setProperty('--base', `${base}px`);
      librero.style.setProperty('--u', `${unidad.toFixed(3)}px`);
      if (tomos.length === VUELTA && librero.clientWidth / unidad > 42) {
        ponerJuego();
        if (librero.classList.contains('librero--listo')) cargarTodo();
      }
      tomos.forEach((tomo) => {
        tomo.h = tomo.alto * unidad;
        tomo.w = tomo.h * 0.75;
        tomo.g = tomo.grueso * unidad;
        tomo.elemento.style.setProperty('--alto', `${tomo.h.toFixed(2)}px`);
        tomo.elemento.style.setProperty('--ancho', `${tomo.w.toFixed(2)}px`);
        tomo.elemento.style.setProperty('--grueso', `${tomo.g.toFixed(2)}px`);
      });
      acomodar();
    }

    // Pone cada tomo en su lugar según la posición
    function acomodar() {
      tomos.forEach((tomo) => {
        let lejos = tomo.lugar - posicion;
        lejos -= total * Math.round(lejos / total);
        const abierto = suavizar(Math.max(0, 1 - Math.abs(lejos)));
        const grados = 90 - abierto * (90 - ABIERTO) + abierto * mirada;
        const angulo = (grados * Math.PI) / 180;
        tomo.lejos = lejos;
        tomo.abierto = abierto;
        tomo.grados = grados;
        tomo.ocupa = tomo.w * Math.cos(angulo) + tomo.g * Math.sin(angulo);
        tomo.fondo = (tomo.w / 2) * Math.sin(angulo) + (tomo.g / 2) * Math.cos(angulo);
      });

      const fila = [...tomos].sort((a, b) => a.lejos - b.lejos);
      let x = 0;
      fila.forEach((tomo) => {
        const aire = tomo.abierto * unidad * 1.7;
        tomo.x = x + aire + tomo.ocupa / 2;
        x += tomo.ocupa + aire * 2 + unidad * 0.12;
      });

      // El centro va en el tomo de frente, o entre los dos que están girando
      const antes = fila.filter((tomo) => tomo.lejos <= 0.0001).pop();
      const sigue = fila[fila.indexOf(antes) + 1] || antes;
      const centro = mezclar(antes.x, sigue.x, limitar(-antes.lejos, 0, 1));
      const orilla = librero.clientWidth / 2 + unidad * 20;

      // El tomo más cercano al centro tapa a los que siguen, de los dos lados
      const faltan = fila.map((tomo) => Math.abs(tomo.x - centro) - tomo.ocupa / 2);
      const frente = faltan.indexOf(Math.min(...faltan));
      fila.forEach((tomo, i) => {
        const capa = total - Math.abs(i - frente);
        if (tomo.capa === capa) return;
        tomo.capa = capa;
        tomo.elemento.style.zIndex = capa;
      });

      tomos.forEach((tomo) => {
        const lugarX = tomo.x - centro;
        const visible = Math.abs(lugarX) < orilla;
        tomo.elemento.style.visibility = visible ? '' : 'hidden';
        if (!visible) return;
        const lugarZ = tomo.abierto * unidad * 2 - tomo.fondo;
        // Las tres caras giran con el tomo: cada una mira a su lado y sale del centro
        const pone = (cara, grados, sale) => {
          cara.style.transform = `translate3d(${lugarX.toFixed(2)}px, 0, ${lugarZ.toFixed(2)}px) rotateY(${grados.toFixed(2)}deg) translateZ(${sale.toFixed(2)}px)`;
        };
        pone(tomo.caras.frente, tomo.grados, tomo.g / 2);
        pone(tomo.caras.atras, tomo.grados + 180, tomo.g / 2);
        pone(tomo.caras.lomo, tomo.grados - 90, tomo.w / 2);
      });
      sombraCentro.style.opacity = Math.max(...fila.map((tomo) => tomo.abierto)).toFixed(2);
    }

    // Trae las portadas que están por verse
    function cargarCerca(centro, alcance = 3) {
      const cerca = tomos.filter((tomo) => {
        let lejos = tomo.lugar - centro;
        lejos -= total * Math.round(lejos / total);
        return Math.abs(lejos) <= alcance;
      });
      return Promise.all(cerca.map((tomo) => cargarFoto($('.tomo__frente img', tomo.elemento))));
    }

    const cargarTodo = () => tomos.forEach((tomo) => $$('img', tomo.elemento).forEach(cargarFoto));

    function pintarFicha(lugar) {
      const producto = productoEn(lugar);
      const enlace = $('.librero__titulo a', librero);
      $('.librero__tipo', librero).textContent = tipoDe(producto);
      enlace.textContent = producto.titulo;
      enlace.href = `#producto-${producto.id}`;

      const compra = $('.librero__compra', librero);
      const precio = crear('p', 'librero__precio', precioDe(producto));
      compra.classList.toggle('librero__compra--pronto', !producto.enlacePago);
      compra.replaceChildren(precio, producto.enlacePago
        ? crearEnlacePago(producto, { clase: 'boton boton--chico', texto: 'Comprar', etiqueta: `Comprar: ${producto.titulo}` })
        : crearAviso(producto, 'boton boton--borde boton--chico'));
    }

    // Gira hasta un lugar. El recorrido puede pasar por varios tomos
    function girarHasta(lugar, { dura = 0, arranque = false } = {}) {
      clearTimeout(reloj);
      barra.classList.remove('librero__avance--corre');
      destino = lugar;
      cargarCerca(lugar);

      if (!arranque) {
        ficha.classList.add('librero__ficha--cambia');
        setTimeout(() => {
          pintarFicha(destino);
          ficha.classList.remove('librero__ficha--cambia');
        }, quieto ? 0 : 240);
      }
      if (quieto) {
        posicion = lugar;
        acomodar();
        return;
      }
      const tramo = Math.abs(lugar - posicion);
      giro = {
        desde: posicion,
        hasta: lugar,
        inicio: performance.now(),
        dura: dura || 620 + 330 * Math.min(tramo, 4),
        curva: arranque ? (t) => 1 - (1 - t) ** 4 : (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
      };
      animar();
    }

    let cuadro = 0;
    function animar() {
      if (cuadro) return;
      const paso = (ahora) => {
        cuadro = 0;
        if (giro) {
          const parte = limitar((ahora - giro.inicio) / giro.dura, 0, 1);
          posicion = mezclar(giro.desde, giro.hasta, giro.curva(parte));
          if (parte === 1) {
            giro = null;
            esperar();
          }
        }
        mirada = mezclar(mirada, miradaMeta, 0.14);
        acomodar();
        if (giro || Math.abs(mirada - miradaMeta) > 0.05) cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    }

    // Después de un rato pasa al siguiente libro (se salta los expedientes)
    const puedeSeguir = () => !pausado && !encima && aLaVista && !document.hidden && !giro;
    function esperar() {
      clearTimeout(reloj);
      barra.classList.remove('librero__avance--corre');
      if (!puedeSeguir()) return;
      void barra.offsetWidth; // reinicia la barrita
      barra.style.setProperty('--espera', `${ESPERA}ms`);
      barra.classList.add('librero__avance--corre');
      reloj = setTimeout(() => {
        let siguiente = Math.round(posicion) + 1;
        while (!TOMOS[ORDEN[enVuelta(siguiente)]]) siguiente += 1;
        girarHasta(siguiente);
      }, ESPERA);
    }

    function pausar(valor) {
      pausado = valor;
      botonPausa.setAttribute('aria-label', pausado ? 'Seguir con el movimiento' : 'Detener el movimiento');
      $('use', botonPausa).setAttribute('href', pausado ? '#i-sigue' : '#i-pausa');
      datos.setAttribute('aria-live', pausado ? 'polite' : 'off');
      esperar();
    }

    /* Botones y teclado */
    librero.addEventListener('click', (evento) => {
      const mueve = evento.target.closest('[data-mueve]');
      if (mueve) {
        pausar(true);
        girarHasta(destino + Number(mueve.dataset.mueve));
      } else if (evento.target.closest('[data-pausa]')) {
        encima = false; // si lo pide, sigue aunque el botón esté seleccionado
        pausar(!pausado);
      }
    });
    librero.addEventListener('keydown', (evento) => {
      const lado = { ArrowLeft: -1, ArrowRight: 1 }[evento.key];
      if (!lado) return;
      evento.preventDefault();
      pausar(true);
      girarHasta(destino + lado);
    });
    librero.addEventListener('focusin', () => { encima = true; esperar(); });
    librero.addEventListener('focusout', () => { encima = false; esperar(); });

    /* Arrastrar con el dedo o el mouse, y tocar un tomo */
    let toque = null;
    escena.addEventListener('pointerdown', (evento) => {
      if (evento.button !== 0) return;
      clearTimeout(reloj);
      giro = null;
      const tocado = evento.target.closest('.tomo');
      toque = {
        x: evento.clientX, desde: posicion, movio: false, ultimo: evento.clientX, cuando: performance.now(), impulso: 0,
        tomo: tomos.find((tomo) => tomo.elemento === tocado),
      };
      escena.setPointerCapture(evento.pointerId);
    });
    escena.addEventListener('pointermove', (evento) => {
      if (!toque) {
        if (!conMouse || quieto) return;
        const caja = escena.getBoundingClientRect();
        miradaMeta = limitar(((evento.clientX - caja.left) / caja.width - 0.5) * 34, -11, 11);
        animar();
        return;
      }
      const recorrido = evento.clientX - toque.x;
      if (!toque.movio && Math.abs(recorrido) < 7) return;
      toque.movio = true;
      escena.classList.add('librero__escena--arrastra');
      const ahora = performance.now();
      toque.impulso = (evento.clientX - toque.ultimo) / Math.max(1, ahora - toque.cuando);
      toque.ultimo = evento.clientX;
      toque.cuando = ahora;
      posicion = toque.desde - recorrido / (unidad * 9);
      acomodar();
    });
    const soltar = (evento) => {
      if (!toque) return;
      const { movio, tomo, impulso } = toque;
      toque = null;
      escena.classList.remove('librero__escena--arrastra');
      if (movio) {
        pausar(true);
        girarHasta(Math.round(posicion - limitar(impulso * 1.6, -3, 3)), { dura: 620 });
      } else if (evento.type === 'pointerup' && tomo) {
        if (Math.abs(tomo.lejos) < 0.5) {
          location.hash = `#producto-${tomo.id}`;
        } else {
          pausar(true);
          girarHasta(Math.round(posicion + tomo.lejos));
        }
      } else {
        girarHasta(Math.round(posicion), { dura: 400 });
      }
    };
    escena.addEventListener('pointerup', soltar);
    escena.addEventListener('pointercancel', soltar);
    if (conMouse) {
      librero.addEventListener('pointerenter', () => { encima = true; esperar(); });
      librero.addEventListener('pointerleave', () => { encima = false; miradaMeta = 0; animar(); esperar(); });
    }

    /* Se detiene cuando no se ve */
    new IntersectionObserver(([entrada]) => {
      aLaVista = entrada.isIntersecting;
      esperar();
    }, { threshold: 0.35 }).observe(librero);
    document.addEventListener('visibilitychange', esperar);
    new ResizeObserver(medir).observe(librero);

    /* Entrada: el librero pasa rápido y se detiene en el primer libro */
    pintarFicha(0);
    pausar(pausado);
    posicion = quieto ? 0 : -7;
    medir();
    const lomos = Promise.all($$('.tomo__lomo img', riel).map(cargarFoto));
    const aTiempo = new Promise((listo) => { setTimeout(listo, 1600); });
    const portadas = quieto ? cargarCerca(0) : cargarCerca(-3, 4);
    Promise.race([Promise.all([lomos, portadas]), aTiempo]).then(() => {
      librero.classList.add('librero--listo');
      medir();
      girarHasta(0, { dura: 2300, arranque: true });
      setTimeout(cargarTodo, 2600);
    });
  }

  /* ---------- 3. Lo que se mueve con la página ---------- */
  const alMoverse = [];
  let pedido = false;
  function revisarMovimiento() {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(() => {
      pedido = false;
      alMoverse.forEach((tarea) => tarea());
    });
  }

  // De 0 (el elemento apenas asoma por abajo) a 1 (terminó de salir por arriba)
  function avanceDe(elemento) {
    if (!elemento.offsetParent) return null;
    const caja = elemento.getBoundingClientRect();
    if (caja.bottom < -200 || caja.top > innerHeight + 200) return null;
    return limitar((innerHeight - caja.top) / (innerHeight + caja.height), 0, 1);
  }

  function prepararCinta() {
    const cinta = $('.cinta');
    const tira = $('.cinta__tira', cinta);
    const palabras = [...tira.children];
    for (let copia = 0; copia < 3; copia += 1) tira.append(...palabras.map((palabra) => palabra.cloneNode(true)));
    if (quieto) return;
    alMoverse.push(() => {
      const avance = avanceDe(cinta);
      if (avance === null) return;
      tira.style.transform = `translate3d(${(-60 - avance * Math.min(innerWidth * 0.7, 900)).toFixed(1)}px, 0, 0)`;
    });
  }

  function prepararExpedientes() {
    const noche = $('#noche');
    const lugar = $('#noche-columnas');
    const contratos = ['renta', 'servicios', 'auto', 'nda', 'web', 'privacidad'].map((id) => porId.get(id));

    const crearExpediente = (producto) => {
      const enlace = crear('a', 'expediente');
      enlace.href = `#producto-${producto.id}`;
      const foto = crear('img');
      foto.src = portadaDe(producto);
      foto.alt = '';
      foto.width = 600;
      foto.height = 800;
      foto.loading = 'lazy';
      enlace.append(foto, crear('strong', '', producto.titulo), crear('span', '', producto.aplica));
      return enlace;
    };

    // Dos columnas en celular, tres en computadora
    let columnas = [];
    const repartir = () => {
      const cuantas = pantallaGrande.matches ? 3 : 2;
      columnas = Array.from({ length: cuantas }, () => crear('div', 'noche__columna'));
      contratos.forEach((producto, i) => columnas[i % cuantas].append(crearExpediente(producto)));
      lugar.replaceChildren(...columnas);
      revisarMovimiento();
    };
    repartir();
    pantallaGrande.addEventListener('change', repartir);
    if (quieto) return;

    const velocidad = [-26, -92, 34]; // cuántos pixeles se adelanta o se atrasa cada columna
    alMoverse.push(() => {
      const avance = avanceDe(noche);
      if (avance === null) return;
      const escala = pantallaGrande.matches ? 1.5 : 0.7;
      columnas.forEach((columna, i) => {
        columna.style.transform = `translate3d(0, ${((avance - 0.5) * velocidad[i] * escala).toFixed(1)}px, 0)`;
      });
    });
  }

  function prepararFotoYAbanico() {
    if (quieto) return;
    const foto = $('.historia__foto');
    const abanico = $('.anuncio__portadas');
    alMoverse.push(() => {
      const avance = avanceDe(foto);
      if (avance !== null) $('img', foto).style.transform = `translate3d(0, ${(-avance * 13.5).toFixed(2)}%, 0)`;
    }, () => {
      const avance = avanceDe(abanico);
      if (avance !== null) abanico.style.setProperty('--abre', suavizar(limitar((avance - 0.16) / 0.36, 0, 1)).toFixed(3));
    });
  }

  /* ---------- 4. Mouse: portadas inclinadas, círculo "Ver" y clic ---------- */
  function prepararMouse() {
    const circulo = crear('div', 'circulo');
    circulo.setAttribute('aria-hidden', 'true');
    circulo.append(crear('span', '', 'Ver'));
    document.body.append(circulo);

    let x = 0;
    let y = 0;
    let metaX = 0;
    let metaY = 0;
    let visible = false;
    let cuadro = 0;
    const seguir = () => {
      x = mezclar(x, metaX, 0.24);
      y = mezclar(y, metaY, 0.24);
      circulo.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      cuadro = visible || Math.hypot(metaX - x, metaY - y) > 0.5 ? requestAnimationFrame(seguir) : 0;
    };

    let inclinada = null;
    const enderezar = () => {
      if (inclinada) inclinada.classList.remove('se-inclina');
      inclinada = null;
    };

    document.addEventListener('pointermove', (evento) => {
      if (evento.pointerType !== 'mouse') return;
      metaX = evento.clientX;
      metaY = evento.clientY;
      const portada = evento.target.closest('.tarjeta__portada, .expediente, .tomo');
      const mostrarlo = Boolean(portada) && evento.buttons === 0;
      if (mostrarlo && !visible && !cuadro) {
        x = metaX;
        y = metaY;
      }
      visible = mostrarlo;
      circulo.classList.toggle('circulo--visible', visible);
      if (visible && !cuadro) cuadro = requestAnimationFrame(seguir);

      const inclinable = evento.target.closest('.tarjeta, .producto__portada');
      if (inclinable !== inclinada) enderezar();
      if (!inclinable) return;
      inclinada = inclinable;
      const caja = inclinable.getBoundingClientRect();
      inclinable.style.setProperty('--ry', `${(((evento.clientX - caja.left) / caja.width - 0.5) * 20).toFixed(1)}deg`);
      inclinable.style.setProperty('--rx', `${((0.5 - (evento.clientY - caja.top) / caja.height) * 12).toFixed(1)}deg`);
      inclinable.classList.add('se-inclina');
    }, { passive: true });
    document.addEventListener('scroll', () => {
      visible = false;
      circulo.classList.remove('circulo--visible');
      enderezar();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => {
      visible = false;
      circulo.classList.remove('circulo--visible');
      enderezar();
    });
  }

  // "Del Clic a la Firma": los rayitos del logo salen donde das clic
  function prepararClic() {
    const espacio = 'http://www.w3.org/2000/svg';
    document.addEventListener('click', (evento) => {
      if (!evento.clientX || !evento.target.closest('a, button, summary')) return;
      const rayos = document.createElementNS(espacio, 'svg');
      const trazo = document.createElementNS(espacio, 'path');
      rayos.setAttribute('class', 'clic');
      rayos.setAttribute('viewBox', '14 10 72 72');
      rayos.setAttribute('aria-hidden', 'true');
      trazo.setAttribute('d', 'M52 18V30M29 27L38 36M75 27L66 36M22 49H35');
      rayos.style.left = `${evento.clientX}px`;
      rayos.style.top = `${evento.clientY}px`;
      rayos.append(trazo);
      rayos.addEventListener('animationend', () => rayos.remove());
      document.body.append(rayos);
    }, true);
  }

  /* ---------- 5. Arranque ---------- */
  if (!quieto) {
    document.documentElement.classList.add('con-efectos');
    prepararApariciones();
    prepararClic();
    if (conMouse) prepararMouse();
  }
  prepararCinta();
  prepararExpedientes();
  prepararFotoYAbanico();

  addEventListener('scroll', revisarMovimiento, { passive: true });
  addEventListener('resize', revisarMovimiento);
  addEventListener('hashchange', revisarMovimiento);
  revisarMovimiento();

  // El librero se arma la primera vez que se ve el inicio
  const revisarInicio = () => {
    if (leerRuta().vista !== 'inicio') return;
    removeEventListener('hashchange', revisarInicio);
    armarLibrero();
  };
  addEventListener('hashchange', revisarInicio);
  revisarInicio();
})();
