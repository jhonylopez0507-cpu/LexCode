/* =========================================================
   Catálogo de la tienda.
   Para agregar un producto: copia un bloque, cambia sus datos
   y guarda su portada en images/portadas/<id>.webp
   El "id" va sin espacios, sin acentos y sin guiones.

   Cada producto está en uno de estos dos estados:
   - Próximamente: lleva la línea  enPreparacion: true,
   - A la venta:   borra esa línea y pon su enlace de Payhip:
                   enlacePago: 'https://payhip.com/b/XXXXX',
   ========================================================= */

const CORREO = "jonathan.lopez05@icloud.com";
const PRECIO_SUSCRIPCION = 129;

// El carrito, el pago y la biblioteca son de prueba, no cobran.
// Con "false" quedan ocultos; con "true" vuelven a aparecer.
const CARRITO_ACTIVO = false;

// Lugar donde aplican los contratos que cambian según la entidad
const DOS_ENTIDADES = "CDMX y Estado de México";

// Lo que descarga quien compra un contrato
const ARCHIVOS_CONTRATO = [
  [
    "Word.",
    "El documento, con lo que tú llenas marcado en amarillo. Si no tienes Word, se llena gratis en Word en línea.",
  ],
  [
    "PDF para imprimir.",
    "El mismo documento con renglones en blanco, para llenarlo a mano.",
  ],
  ["Ejemplo lleno.", "Con datos inventados, para que veas cómo queda."],
  ["Guía.", "Qué poner en cada campo, qué revisar antes de firmar y la ley."],
];

const CATEGORIAS = {
  todo: { titulo: "Toda la tienda", intro: "" },
  ebooks: {
    titulo: "Ebooks",
    intro:
      "De derecho, de desarrollo web y del punto donde se juntan. Los compras una vez y son tuyos.",
  },
  contratos: {
    titulo: "Contratos",
    intro:
      "En Word para llenarlos y en PDF para imprimirlos, con un ejemplo lleno, la ley en que se basan y el lugar donde aplican.",
  },
  compendios: {
    titulo: "Compendios de leyes",
    intro:
      "Próximamente. El texto de la ley es público. Aquí vas a encontrarlo junto, con índice, notas y la fecha de su última reforma.",
  },
  desarrollo: {
    titulo: "Desarrollo web",
    intro: "Para aprender, cobrar y proteger lo que programas.",
  },
  ia: {
    titulo: "Inteligencia artificial",
    intro:
      "Claude explicado paso a paso, para tu trabajo diario y para el despacho.",
  },
};

const PRODUCTOS = [
  {
    id: "claude",
    tipo: "Ebook",
    categorias: ["ebooks", "ia"],
    titulo: "Imagínalo. Dilo. Y se hace.",
    precio: 249,
    enlacePago: "https://payhip.com/b/bPW9K", // venta real en Payhip
    formato: "PDF",
    paginas: "264",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 60 lecciones, 66 prompts",
    descripcion:
      "Curso práctico con Claude, de principiante a avanzado: lecciones cortas, prompts para copiar y un proyecto real en cada módulo. Guía independiente, no afiliada a Anthropic.",
    partes: [
      ["1", "Claude básico"],
      ["2", "Diseño de prompts"],
      ["3", "Generación de contenido"],
      ["4", "Habilidades de Claude"],
      ["5", "Flujo de trabajo"],
      ["6", "Conectores"],
      ["7", "Automatización"],
      ["8", "Código con Claude"],
    ],
  },
  {
    id: "abogados",
    tipo: "Ebook",
    categorias: ["ebooks", "ia"],
    titulo: "Pídelo. Compruébalo. Fírmalo.",
    precio: 299,
    enlacePago: "https://payhip.com/b/RcB8k", // venta real en Payhip
    formato: "PDF",
    paginas: "251",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 51 lecciones, 54 prompts",
    descripcion:
      "Inteligencia artificial para abogados en México: pide un borrador como se escribe una demanda, comprueba cada cita en su fuente oficial y cuida el secreto de tu cliente. Guía práctica con Claude, independiente y no afiliada a Anthropic.",
    partes: [
      ["1", "Antes de abrir el expediente"],
      ["2", "El secreto profesional"],
      ["3", "Pídelo: el encargo"],
      ["4", "Compruébalo: las fuentes"],
      ["5", "Contratos"],
      ["6", "Litigio"],
      ["7", "El despacho"],
      ["8", "Herramientas propias"],
    ],
  },
  {
    id: "primera",
    tipo: "Ebook",
    categorias: ["ebooks", "desarrollo"],
    titulo: "Tu primera página web",
    precio: 199,
    enlacePago: "https://payhip.com/b/gfxB6", // venta real en Payhip
    formato: "PDF y ZIP",
    paginas: "270",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 49 lecciones y todo el código",
    descripcion:
      "HTML, CSS y JavaScript desde cero. Construyes la tienda completa de un taller de velas, con catálogo y pedidos por WhatsApp, la revisas en el celular y la publicas en internet.",
    partes: [
      ["1", "Cómo funciona una página"],
      ["2", "Escríbela: HTML"],
      ["3", "Dale forma: CSS"],
      ["4", "Mírala en todos lados"],
      ["5", "Dale vida: JavaScript"],
      ["6", "Publícala"],
      ["7", "Programa con inteligencia artificial"],
      ["8", "De tu página a la de alguien más"],
    ],
  },
  {
    id: "freelance",
    tipo: "Ebook",
    categorias: ["ebooks", "desarrollo"],
    titulo: "Lo legal del freelance web",
    precio: 199,
    enlacePago: "https://payhip.com/b/iedq0", // venta real en Payhip
    formato: "PDF",
    paginas: "272",
    edicion: "Diciembre de 2026",
    contiene: "8 módulos, 51 lecciones, 21 cláusulas, 6 formatos",
    descripcion:
      "Qué escribir antes de empezar, de quién es el código, cómo facturar y qué hacer si no te pagan. Leyes mexicanas consultadas en diciembre de 2026, con los códigos civiles de la Ciudad de México y el Estado de México. No sustituye la asesoría de un abogado.",
    partes: [
      ["1", "Trabajar por tu cuenta"],
      ["2", "Páctalo"],
      ["3", "De quién es lo que haces"],
      ["4", "Los datos de otros"],
      ["5", "Entrégalo"],
      ["6", "Cóbralo"],
      ["7", "Cuando no te pagan"],
      ["8", "Tu despacho web"],
    ],
  },
  {
    id: "web",
    tipo: "Contrato",
    categorias: ["contratos", "desarrollo"],
    titulo: "Desarrollo de página web",
    precio: 199,
    enlacePago: "https://payhip.com/b/LHtEe", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Contrato para cada entidad, dos anexos, ejemplo lleno y guía",
    ley: "Ley Federal del Derecho de Autor y el código civil de cada entidad",
    descripcion:
      "Para quien hace páginas web y para quien las encarga. Deja por escrito qué se entrega, cuánto se paga, cuántos cambios incluye el precio y de quién es el código.",
    partes: [
      [
        "PRIMERA. Entregables y plazo",
        "Páginas, secciones y funciones, en una lista que firman los dos.",
      ],
      [
        "SEGUNDA. Precio y pago",
        "Anticipo al firmar, saldo al aceptar la página y qué pasa si un pago se atrasa.",
      ],
      [
        "TERCERA. Cambios y aceptación",
        "Cuántas rondas entran en el precio y cómo se cobra lo demás.",
      ],
      [
        "CUARTA. Contenido del Cliente",
        "El cliente entrega textos, fotos y logotipo, y responde por tener permiso de usarlos.",
      ],
      [
        "QUINTA. Derechos de autor",
        "Quién se queda con el código y desde cuándo. Eligen una de dos opciones.",
      ],
      [
        "SEXTA. Dominio y hospedaje",
        "Quedan a nombre del cliente, que paga las renovaciones.",
      ],
      [
        "SÉPTIMA. Terminación",
        "Qué se paga y qué se entrega si el proyecto se cancela.",
      ],
      [
        "Y ocho cláusulas más",
        "Garantía, confidencialidad, datos personales, responsabilidad y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 30",
        "Ceder los derechos exige un contrato por escrito. De palabra, la cesión es nula.",
      ],
      [
        "Art. 83",
        "Lo hecho por encargo es de quien lo encarga, salvo que pacten otra cosa.",
      ],
      [
        "Art. 103",
        "Los derechos sobre un programa se pueden ceder sin límite de tiempo.",
      ],
    ],
  },
  {
    id: "renta",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Arrendamiento de casa habitación",
    precio: 149,
    enlacePago: "https://payhip.com/b/FtkIP", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, inventario, acta de entrega, recibos, ejemplo lleno y guía",
    ley: "Código civil de cada entidad y Ley de Rentas de la CDMX",
    descripcion:
      "Para rentar una casa o un departamento con reglas claras sobre la renta, el aumento, el depósito y las reparaciones. La versión de la Ciudad de México ya sigue la nueva Ley de Rentas, publicada el 21 de diciembre de 2026.",
    partes: [
      [
        "PRIMERA. Inmueble y uso",
        "Qué se renta, en qué estado se entrega y con qué inventario.",
      ],
      ["SEGUNDA. Renta", "Cuánto se paga, qué día y a qué cuenta."],
      [
        "TERCERA. Aumento",
        "Una vez al año: sin rebasar la inflación en la CDMX y hasta 10 % en el Estado de México.",
      ],
      [
        "CUARTA. Depósito y garantía",
        "Cuánto se deja, qué cubre y cuándo se devuelve.",
      ],
      [
        "QUINTA. Plazo",
        "Un año como mínimo en la CDMX y tres como máximo en el Estado de México.",
      ],
      [
        "SEXTA. Servicios y reparaciones",
        "Quién paga luz, agua, mantenimiento y descomposturas.",
      ],
      [
        "SÉPTIMA. Registro",
        "En la CDMX lo hace el arrendador. En el Estado de México no hace falta.",
      ],
      [
        "Y nueve cláusulas más",
        "Obligado solidario, venta del inmueble, salida antes de tiempo, entrega final y las demás.",
      ],
    ],
    articulos: [
      [
        "Art. 2448 D, CDMX",
        "El aumento anual no puede rebasar la inflación del año anterior.",
      ],
      [
        "Art. 2448 F, CDMX",
        "El arrendador registra el contrato en el registro digital de la ciudad.",
      ],
      [
        "Art. 7.672, Estado de México",
        "La renta de una vivienda se pacta por tres años como máximo.",
      ],
      [
        "Art. 7.698, Estado de México",
        "Al renovar, la renta no puede subir más de diez por ciento.",
      ],
    ],
  },
  {
    id: "servicios",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Prestación de servicios profesionales",
    precio: 149,
    enlacePago: "https://payhip.com/b/SO5rN", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Contrato para cada entidad, dos anexos, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para contadores, abogadas, arquitectos, diseñadoras, consultores y cualquier persona que trabaje por honorarios. Define qué incluye el servicio, cuándo se cobra y cómo se termina antes de tiempo.",
    muestra: [
      "CUARTA. Independencia.",
      "El Prestador realiza el servicio con sus propios medios y horario. Las partes reconocen que entre ellas no existe relación laboral.",
    ],
    partes: [
      ["PRIMERA. Servicio", "Qué harás y qué no está incluido."],
      ["SEGUNDA. Honorarios", "Cuánto, cuándo y contra qué entregas."],
      ["TERCERA. Plazo", "Fechas de inicio, avances y entrega final."],
      ["CUARTA. Independencia", "Cada quien trabaja por su cuenta."],
      ["QUINTA. Terminación", "Cómo se cierra antes de tiempo y qué se paga."],
      [
        "Y siete cláusulas más",
        "Derechos sobre lo entregado, confidencialidad, datos personales, responsabilidad y las demás.",
      ],
    ],
    articulos: [
      [
        "Arts. 2606, CDMX, y 7.825, Estado de México",
        "Los honorarios se pactan libremente entre las partes.",
      ],
      [
        "Arts. 2614, CDMX, y 7.833, Estado de México",
        "Quien no pueda seguir con el servicio avisa a tiempo o responde de los daños.",
      ],
      [
        "Arts. 2615, CDMX, y 7.834, Estado de México",
        "Quien presta el servicio responde por negligencia, impericia o dolo.",
      ],
    ],
  },
  {
    id: "nda",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Convenio de confidencialidad",
    precio: 99,
    enlacePago: "https://payhip.com/b/omxFO", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene: "Convenio, tres anexos, ejemplo lleno y guía",
    ley: "Ley Federal de Protección a la Propiedad Industrial",
    descripcion:
      "Para enseñar una idea, una receta, una lista de clientes o tu código antes de cerrar un trato. Dice qué es confidencial, para qué puede usarse, cuánto dura el secreto y qué pasa si alguien lo rompe.",
    muestra: [
      "SEGUNDA. Uso permitido.",
      "Quien recibe la información solo podrá usarla para evaluar el proyecto descrito en este convenio y la guardará en secreto durante el plazo de la carátula.",
    ],
    partes: [
      [
        "PRIMERA. Qué es confidencial",
        "Ideas, clientes, precios, código o lo que definan.",
      ],
      ["SEGUNDA. Uso permitido", "Para qué puede usarse y quién puede verla."],
      ["TERCERA. Excepciones", "Lo que ya era público o pide una autoridad."],
      ["CUARTA. Duración", "Cuánto tiempo hay que guardar el secreto."],
      ["QUINTA. Incumplimiento", "Qué pasa si alguien la comparte."],
      [
        "Y cuatro cláusulas más",
        "De quién es la información, datos personales, avisos y tribunales.",
      ],
    ],
    articulos: [
      [
        "Art. 163",
        "Es secreto industrial la información con valor por ser confidencial y que su dueño cuida con medidas para mantenerla así.",
      ],
      [
        "Art. 165",
        "Las cláusulas de confidencialidad deben precisar qué comprenden.",
      ],
      [
        "Art. 402",
        "Divulgar o usar un secreto sin permiso, para obtener un beneficio o causar un daño, puede ser delito.",
      ],
    ],
  },
  {
    id: "auto",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Compraventa de auto usado",
    precio: 99,
    enlacePago: "https://payhip.com/b/HioA0", // venta real en Payhip
    aplica: DOS_ENTIDADES,
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Contrato para cada entidad, carta responsiva, lista de documentos, recibos, ejemplo lleno y guía",
    ley: "Código civil de cada entidad",
    descripcion:
      "Para vender o comprar un auto entre particulares. Deja claros el precio, los adeudos, los documentos y la hora exacta en que el auto cambia de manos.",
    muestra: [
      "TERCERA. Entrega.",
      "El Vendedor entrega el vehículo al Comprador el día y la hora que aparecen en la carta responsiva. A partir de ese momento, el Comprador responde por su uso: multas, daños, adeudos y cualquier hecho en que intervenga el vehículo.",
    ],
    partes: [
      ["PRIMERA. Vehículo", "Marca, modelo, serie, motor y placas."],
      ["SEGUNDA. Precio", "Cuánto es y cómo se paga."],
      ["TERCERA. Entrega", "Fecha y hora en que cambia de manos."],
      [
        "CUARTA. Documentos",
        "Factura, tenencias, verificación y tarjeta de circulación.",
      ],
      [
        "QUINTA. Adeudos",
        "Quién paga multas y tenencias anteriores a la venta.",
      ],
      [
        "SEXTA. Vicios ocultos",
        "Qué pasa si el auto tenía una falla que no se dijo.",
      ],
      [
        "Y cuatro cláusulas más",
        "Reclamos de otras personas, incumplimiento, avisos y tribunales.",
      ],
    ],
    articulos: [
      [
        "Arts. 2269, CDMX, y 7.552, Estado de México",
        "Vender algo ajeno es nulo.",
      ],
      [
        "Arts. 2142, CDMX, y 7.388, Estado de México",
        "Si el auto tenía un defecto oculto grave, quien compró puede devolverlo o pedir una rebaja.",
      ],
      [
        "Arts. 2312, CDMX, y 7.594, Estado de México",
        "Quien vende puede conservar la propiedad hasta recibir todo el pago.",
      ],
    ],
  },
  {
    id: "privacidad",
    tipo: "Aviso",
    categorias: ["contratos", "desarrollo"],
    titulo: "Aviso de privacidad",
    precio: 99,
    enlacePago: "https://payhip.com/b/ST0ks", // venta real en Payhip
    aplica: "Todo México",
    formato: "Word y PDF",
    edicion: "Diciembre de 2026",
    contiene:
      "Tres avisos, hoja de consentimiento, solicitud ARCO, ejemplos llenos y guía",
    ley: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares",
    descripcion:
      "Tres avisos completos, para página web, tienda en línea y consultorio, cada uno con su versión corta para el formulario y para WhatsApp. Siguen la ley federal de datos personales, con su reforma de noviembre de 2025.",
    muestra: [
      "Para qué usamos tus datos.",
      "Al comprar después de conocer este aviso, usamos tus datos para entregarte tu compra, mandarte tu comprobante y responder tus dudas. Solo si marcas la casilla, también los usamos para avisarte de novedades y promociones.",
    ],
    archivos: [
      [
        "Word.",
        "Los tres avisos y la solicitud ARCO, con lo que tú llenas marcado en amarillo. Si no tienes Word, se llenan gratis en Word en línea.",
      ],
      [
        "PDF para imprimir.",
        "El aviso para consultorio, con la hoja que firma el paciente, y la solicitud ARCO.",
      ],
      ["Ejemplos llenos.", "Uno de cada documento, con datos inventados."],
      ["Guía.", "Qué contestar antes de escribir, dónde va cada texto y la ley."],
    ],
    partes: [
      ["Quién eres", "Tu identidad y tu domicilio."],
      ["Qué datos pides", "Y cuáles son sensibles."],
      ["Para qué los usas", "Separa lo necesario de lo que requiere permiso."],
      [
        "Derechos ARCO",
        "Cómo piden acceso, rectificación, cancelación u oposición.",
      ],
      ["Cambios", "Cómo avisas si el texto cambia."],
      [
        "Textos cortos",
        "Para el formulario, la casilla de permiso y el primer mensaje de WhatsApp.",
      ],
    ],
    articulos: [
      [
        "Arts. 14 a 16",
        "Ordenan el aviso, lo que debe decir y cuándo basta mostrar primero el corto.",
      ],
      [
        "Art. 8",
        "Los datos de salud piden consentimiento expreso, por escrito y con firma.",
      ],
      [
        "Arts. 21 a 34",
        "Regulan los derechos ARCO: requisitos, plazos y costos.",
      ],
    ],
  },
  {
    id: "digital",
    tipo: "Compendio",
    categorias: ["compendios", "desarrollo"],
    titulo: "Negocio digital",
    precio: 179,
    enPreparacion: true,
    formato: "PDF",
    descripcion:
      "Las leyes para vender en línea, tratar datos de clientes y cuidar lo que creas, juntas y con índice.",
    partes: [
      ["LFPC", "Ley Federal de Protección al Consumidor"],
      [
        "LFPDPPP",
        "Ley Federal de Protección de Datos Personales en Posesión de los Particulares",
      ],
      ["LFDA", "Ley Federal del Derecho de Autor"],
      ["CCom", "Código de Comercio, comercio electrónico"],
    ],
  },
  {
    id: "trabajo",
    tipo: "Compendio",
    categorias: ["compendios"],
    titulo: "Trabajo y seguridad social",
    precio: 179,
    enPreparacion: true,
    formato: "PDF",
    descripcion:
      "Para contratar, calcular prestaciones o llevar un caso laboral con todo a la mano.",
    partes: [
      ["LFT", "Ley Federal del Trabajo"],
      ["LSS", "Ley del Seguro Social"],
      ["Infonavit", "Ley del Infonavit"],
    ],
  },
  {
    id: "civil",
    tipo: "Compendio",
    categorias: ["compendios"],
    titulo: "Civil y familiar, CDMX",
    precio: 179,
    enPreparacion: true,
    formato: "PDF",
    descripcion:
      "Para contratos, herencias, divorcios y juicios civiles en la capital.",
    partes: [
      ["CC", "Código Civil para la Ciudad de México"],
      ["CNPCF", "Código Nacional de Procedimientos Civiles y Familiares"],
    ],
  },
];
