# Del Clic a la Firma · Ebooks de derecho, web e inteligencia artificial

## Descripción del proyecto

Del Clic a la Firma es una librería en línea de derecho, desarrollo web e inteligencia artificial, hecha en México. Vende ebooks en PDF y contratos en Word listos para llenar, y prepara compendios de leyes y una suscripción.

Ya están a la venta cuatro ebooks: "Imagínalo. Dilo. Y se hace.", "Pídelo. Compruébalo. Fírmalo.", "Tu primera página web" y "Lo legal del freelance web". También seis documentos: contratos de página web, de arrendamiento, de servicios profesionales y de compraventa de auto, para la Ciudad de México y el Estado de México, y un convenio de confidencialidad y un aviso de privacidad para todo México. El cobro y la entrega se hacen en Payhip, con Mercado Pago. Lo demás aparece como "Próximamente".

## Qué encontrarás aquí

- Inicio con un librero en 3D: los lomos van en fila y el libro de enfrente voltea para enseñar su portada. Se mueve solo, con flechas, con el teclado o con el dedo.
- Títulos que suben, portadas que se inclinan y un panel de contratos que avanza a distinta velocidad.
- Categorías, productos destacados y una muestra de contrato que se llena sola.
- Tienda con búsqueda, filtros por precio, lugar y tipo de archivo, y cuatro formas de ordenar.
- Página de cada producto, con su índice o sus cláusulas de muestra. Los contratos también enseñan cuatro páginas por dentro, la ley en que se basan y lo que se descarga.
- Botón "Comprar ahora" que lleva al pago seguro con tarjeta en Payhip.
- Botón "Avísame" en lo que todavía no sale: abre un correo ya escrito.
- Favoritos, página del autor, nosotros y avisos legales.

```
├── index.html          Todas las pantallas y las plantillas
├── css/styles.css      Estilos (primero celular, luego computadora)
├── css/efectos.css     Estilos del librero, los paneles y el pie
├── js/datos.js         Catálogo: aquí se agregan o cambian productos
├── js/utilidades.js    Pesos, fechas, cantidad en letra y validaciones
├── js/app.js           Estado, pantallas, acciones y eventos
├── js/efectos.js       Librero giratorio y movimiento
├── images/             Fotos y portadas
├── images/dentro/      Páginas de muestra de cada contrato
├── images/librero/     Portadas y lomos para el librero
└── screenshots/        Capturas para este documento
```

**Capturas**

![Inicio en computadora](screenshots/inicio.png)

![Tienda](screenshots/tienda.png)

![Inicio en celular](screenshots/celular.png)

## Características técnicas

- HTML semántico, con etiquetas `<template>` para las piezas que se repiten.
- CSS con variables, Grid, Flexbox y media queries. Nombres de clase estilo BEM.
- JavaScript sin librerías ni compilación.
- Librero en 3D hecho con `perspective` y `rotateY` de CSS. JavaScript calcula el lugar y el giro de cada tomo, y acomoda sus tres caras por separado para que también se vea completo en Safari.
- Las animaciones usan `transform` y `opacity`, y se detienen cuando no se ven. Si el equipo pide "menos movimiento", la página se queda quieta.
- Navegación por la dirección (`#tienda`, `#producto-claude`), así funciona el botón "Atrás".
- Los favoritos se guardan con `localStorage`. Si el navegador lo bloquea, la tienda sigue funcionando.
- Accesibilidad: etiquetas en los campos, manejo del foco y enlace para saltar al contenido.
- El texto que escribe el visitante se muestra con `textContent`, no con `innerHTML`.
- El carrito, el pago y la biblioteca de prueba siguen en el código, ocultos con `CARRITO_ACTIVO` en `js/datos.js`.

## Cómo se hizo

Primero se diseñaron las pantallas y después se programaron en HTML, CSS y JavaScript, sin plantillas de terceros. El diseño y el código se desarrollaron con apoyo de Claude (inteligencia artificial). La estructura está separada en datos, utilidades y lógica para que sea fácil de mantener.

## Instalación y uso

1. Descarga y descomprime el proyecto. Conserva las carpetas como están.
2. Abre `index.html` en tu navegador. No hay nada que instalar.
3. Para editar, usa Visual Studio Code. La extensión Live Server recarga la página al guardar.

**Poner un producto a la venta**

1. Crea el producto en Payhip y copia su enlace.
2. En `js/datos.js`, busca el producto y borra la línea `enPreparacion: true,`.
3. En su lugar escribe `enlacePago: 'https://payhip.com/b/XXXXX',` con tu enlace.

**Cambiar una portada:** guárdala en `images/portadas/` con el mismo nombre que el `id` del producto, en formato `.webp`. Para el librero hacen falta dos imágenes más en `images/librero/`: la portada (`id.webp`) y el lomo (`id-lomo.webp`). Los contratos llevan una más, con sus páginas por dentro, en `images/dentro/`.

**Quitar el movimiento:** borra en `index.html` la línea de `js/efectos.js`. La tienda funciona igual.

**Importante:** los archivos que se venden (PDF y Word) nunca van en este repositorio, porque es público y cualquiera podría descargarlos sin pagar. Payhip los entrega después del pago.

**Publicar:** GitHub Pages sirve para mostrar el proyecto, pero sus reglas no permiten usarlo para comercio electrónico. La tienda abierta al público debe estar en un hospedaje que permita uso comercial.

## Tecnologías principales

HTML5 · CSS3 · JavaScript (ES2020) · Google Fonts (Besley, Nunito Sans y Courier Prime) · Payhip y Mercado Pago para el cobro

## Por qué es diferente

Junta dos oficios que casi nunca vienen juntos: el derecho y el desarrollo web. No solo enlista archivos: deja ver por dentro cada libro antes de comprarlo, escribe la cantidad en letra mientras cambias la renta y dice en qué ley se basa cada documento.
