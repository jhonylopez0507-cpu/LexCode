# Del Clic a la Firma · Librería de contratos, leyes y ebooks

## Descripción del proyecto

Del Clic a la Firma es una librería en línea de derecho y desarrollo web. Ofrece contratos listos para llenar, compendios de leyes mexicanas, ebooks y una suscripción mensual.

Es una **versión de demostración**: se puede recorrer como cliente, pero no cobra, no envía correos y las descargas son archivos de muestra.

## Qué encontrarás aquí

- Inicio con categorías, productos destacados y una muestra de contrato que se llena sola.
- Tienda con búsqueda, filtros por precio, lugar y tipo de archivo, y cuatro formas de ordenar.
- Página de cada producto, con índice o cláusulas de muestra y su base legal.
- Favoritos, carrito y pago de prueba con tarjeta, OXXO o SPEI, con datos para factura.
- Suscripción con consentimiento expreso y cancelación desde la biblioteca.
- Biblioteca de compras, autor, nosotros y avisos legales (pendientes de redactar).

```
├── index.html          Todas las pantallas y las plantillas
├── css/styles.css      Estilos (primero celular, luego computadora)
├── js/datos.js         Catálogo: aquí se agregan o cambian productos
├── js/utilidades.js    Pesos, fechas, cantidad en letra y validaciones
├── js/app.js           Estado, pantallas, acciones y eventos
└── images/             Fotos y portadas
```

**Capturas**

![Inicio en computadora](screenshots/inicio.png)

![Tienda](screenshots/tienda.png)

![Inicio en celular](screenshots/celular.png)

## Características técnicas

- HTML semántico, con etiquetas `<template>` para las piezas que se repiten.
- CSS con variables, Grid, Flexbox y media queries. Nombres de clase estilo BEM.
- JavaScript sin librerías ni compilación.
- Navegación por la dirección (`#tienda`, `#producto-web`), así funciona el botón "Atrás".
- El carrito, los favoritos y la biblioteca se guardan con `localStorage`. Si el navegador lo bloquea, la tienda sigue funcionando.
- Accesibilidad: etiquetas en los campos, mensajes de error junto a cada campo, manejo del foco y enlace para saltar al contenido.
- El texto que escribe el visitante se muestra con `textContent`, no con `innerHTML`.

## Cómo se hizo

Primero se diseñaron las pantallas y después se programaron a mano en HTML, CSS y JavaScript, sin plantillas de terceros. El diseño y el código se desarrollaron con apoyo de Claude (inteligencia artificial). La estructura está separada en datos, utilidades y lógica para que sea fácil de mantener.

## Instalación y uso

1. Descarga y descomprime el proyecto. Conserva las carpetas como están.
2. Abre `index.html` en tu navegador. No hay nada que instalar.
3. Para editar, usa Visual Studio Code. La extensión Live Server recarga la página al guardar.

**Cambiar productos:** edita `js/datos.js`. La portada va en `images/portadas/` con el mismo nombre que el `id`, en formato `.webp`.

**Completar tus datos:** busca los textos entre corchetes, como `[RESPONSABLE Y DOMICILIO]`, en `index.html` y `js/app.js`.

**Publicar:** GitHub Pages sirve para mostrar el proyecto en tu portafolio, pero sus reglas no permiten usarlo para un negocio en línea o comercio electrónico. Para la tienda real usa un hospedaje que permita uso comercial, como Netlify.

### Antes de vender de verdad

- **Cobro:** conectar un servicio de pagos (por ejemplo, Stripe o Mercado Pago). Los datos de tarjeta nunca deben capturarse en tu propio formulario.
- **Entrega:** los archivos que vendes no deben estar dentro de estas carpetas, porque cualquiera podría descargarlos sin pagar. Deben entregarse desde un servidor o un servicio de venta digital, después de confirmar el pago.
- **Suscripción:** el cobro mensual y el aviso previo deben hacerse desde el servidor.
- **Legal:** redactar aviso de privacidad, términos y política de reembolsos.

## Tecnologías principales

HTML5 · CSS3 · JavaScript (ES2020) · Google Fonts (Besley, Nunito Sans y Courier Prime)

## Por qué es diferente

Junta dos oficios que casi nunca vienen juntos: el derecho y el desarrollo web. No solo enlista archivos: deja ver por dentro cada documento antes de comprarlo, escribe la cantidad en letra mientras cambias la renta y dice en qué ley se basa cada contrato.
