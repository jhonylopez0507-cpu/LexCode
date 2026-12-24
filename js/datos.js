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
      "Próximamente. En Word para llenarlos y en PDF para leerlos, con la ley en que se basan y el lugar donde aplican.",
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
    enPreparacion: true,
    aplica: "Todo México",
    formato: "Word y PDF",
    ley: "Ley Federal del Derecho de Autor",
    descripcion:
      "Para cobrar anticipo, poner un límite a los cambios y dejar por escrito de quién es el código.",
    partes: [
      [
        "PRIMERA. Entregables",
        "Páginas, secciones y funciones, en una lista que firman los dos.",
      ],
      [
        "SEGUNDA. Precio",
        "Cuánto se paga, en qué fechas y qué pasa si un pago se atrasa.",
      ],
      [
        "TERCERA. Cambios",
        "Cuántas rondas entran en el precio y cómo se cobra lo demás.",
      ],
      [
        "CUARTA. Contenido",
        "El cliente entrega textos, fotos y logotipo, y responde por tener permiso de usarlos.",
      ],
      [
        "QUINTA. Derechos de autor",
        "Quién se queda con el código y desde cuándo.",
      ],
      [
        "SEXTA. Dominio y hospedaje",
        "A nombre de quién quedan y quién paga la renovación.",
      ],
      [
        "SÉPTIMA. Terminación",
        "Qué se paga y qué se entrega si el proyecto se cancela.",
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
    enPreparacion: true,
    aplica: "Ciudad de México",
    formato: "Word y PDF",
    ley: "Código Civil de la CDMX",
    descripcion:
      "Renta, depósito e inventario claros desde el primer día, con el aumento que permite la ley en la capital.",
    partes: [
      [
        "PRIMERA. Inmueble",
        "Qué se renta, en qué estado se entrega y con qué inventario.",
      ],
      ["SEGUNDA. Renta", "Cuánto se paga, qué día y a qué cuenta."],
      ["TERCERA. Aumento", "Una vez al año y sin rebasar la inflación."],
      ["CUARTA. Depósito", "Cuánto se deja, qué cubre y cuándo se devuelve."],
      ["QUINTA. Plazo", "Un año como mínimo, obligatorio para los dos."],
      [
        "SEXTA. Servicios y reparaciones",
        "Quién paga luz, agua, mantenimiento y descomposturas.",
      ],
      [
        "SÉPTIMA. Registro",
        "El arrendador registra el contrato ante el Gobierno de la ciudad.",
      ],
    ],
    articulos: [
      [
        "Art. 2448-D",
        "El aumento anual no puede rebasar la inflación del año anterior. Vigente desde el 29 de agosto de 2024.",
      ],
      [
        "Art. 2448-F",
        "El arrendador debe registrar el contrato en el registro digital de la ciudad.",
      ],
    ],
  },
  {
    id: "servicios",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Prestación de servicios profesionales",
    precio: 149,
    enPreparacion: true,
    aplica: "Ciudad de México",
    formato: "Word y PDF",
    ley: "Código Civil de la CDMX",
    descripcion:
      "Para cobrar honorarios con alcance, plazos y una salida ordenada si la relación termina antes.",
    muestra: [
      "CUARTA. Independencia.",
      "El prestador realiza el servicio con sus propios medios y horario. Las partes reconocen que entre ellas no existe relación laboral.",
    ],
    partes: [
      ["PRIMERA. Servicio", "Qué harás y qué no está incluido."],
      ["SEGUNDA. Honorarios", "Cuánto, cuándo y contra qué entregas."],
      ["TERCERA. Plazo", "Fechas de inicio, avances y entrega final."],
      ["CUARTA. Independencia", "Cada quien trabaja por su cuenta."],
      ["QUINTA. Terminación", "Cómo se cierra antes de tiempo y qué se paga."],
    ],
  },
  {
    id: "nda",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Convenio de confidencialidad",
    precio: 99,
    enPreparacion: true,
    aplica: "Todo México",
    formato: "Word y PDF",
    ley: "Ley Federal de Protección a la Propiedad Industrial",
    descripcion:
      "Para enseñar una idea, una lista de clientes o tu código antes de cerrar trato.",
    muestra: [
      "SEGUNDA. Uso permitido.",
      "Quien recibe la información solo podrá usarla para evaluar el proyecto descrito en este convenio y la guardará en secreto durante 2 años.",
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
    ],
  },
  {
    id: "auto",
    tipo: "Contrato",
    categorias: ["contratos"],
    titulo: "Compraventa de auto",
    precio: 99,
    enPreparacion: true,
    aplica: "Ciudad de México",
    formato: "Word y PDF",
    ley: "Código Civil de la CDMX",
    descripcion:
      "Entre particulares, con carta responsiva y la lista de documentos que se entregan.",
    muestra: [
      "TERCERA. Entrega.",
      "El vendedor entrega el vehículo al comprador el día y la hora que aparecen en la carta responsiva. A partir de ese momento, el comprador responde por su uso.",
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
    ],
  },
  {
    id: "privacidad",
    tipo: "Aviso",
    categorias: ["contratos", "desarrollo"],
    titulo: "Aviso de privacidad",
    precio: 99,
    enPreparacion: true,
    aplica: "Todo México",
    formato: "Word y PDF",
    ley: "Ley de datos personales de 2025",
    descripcion:
      "Para tu página, tu tienda o tu consultorio, con los requisitos de la ley de 2025.",
    muestra: [
      "Para qué usamos tus datos.",
      "Para entregarte tu compra, mandarte tu comprobante y responder tus dudas. Con tu permiso, también para avisarte de novedades.",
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
