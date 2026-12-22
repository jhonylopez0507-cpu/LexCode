/* =========================================================
   Funciones pequeñas que usa toda la tienda.
   No tocan la página: reciben un dato y devuelven otro.
   ========================================================= */

// 1299 -> "$1,299"
function formatoPeso(numero) {
  return '$' + numero.toLocaleString('es-MX');
}

// "Página" -> "pagina" (para buscar sin importar acentos ni mayúsculas)
function sinAcentos(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// 12500 -> "doce mil quinientos pesos 00/100 M.N." (de 0 a 999,999,999)
function cantidadEnLetra(numero) {
  const unidades = ['', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiún', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
  const decenas = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

  const tresCifras = (n) => {
    if (n === 100) return 'cien';
    const resto = n % 100;
    const unidad = resto % 10;
    const final = resto < 30
      ? unidades[resto]
      : decenas[Math.floor(resto / 10)] + (unidad ? ' y ' + unidades[unidad] : '');
    return [centenas[Math.floor(n / 100)], final].filter(Boolean).join(' ');
  };

  const millones = Math.floor(numero / 1000000);
  const miles = Math.floor(numero / 1000) % 1000;
  const resto = numero % 1000;
  const partes = [];

  if (millones) partes.push(millones === 1 ? 'un millón' : tresCifras(millones) + ' millones');
  if (miles) partes.push(miles === 1 ? 'mil' : tresCifras(miles) + ' mil');
  if (resto) partes.push(tresCifras(resto));
  if (!numero) partes.push('cero');

  const de = numero && numero % 1000000 === 0 ? ' de' : '';
  const moneda = numero === 1 ? ' peso' : ' pesos';
  return partes.join(' ') + de + moneda + ' 00/100 M.N.';
}

// Suma un mes sin saltarse febrero: 31 de enero -> 28 de febrero
function sumarUnMes(fecha) {
  const resultado = new Date(fecha);
  const dia = resultado.getDate();
  resultado.setDate(1);
  resultado.setMonth(resultado.getMonth() + 1);
  const ultimoDia = new Date(resultado.getFullYear(), resultado.getMonth() + 1, 0).getDate();
  resultado.setDate(Math.min(dia, ultimoDia));
  return resultado;
}

function fechaLarga(fecha) {
  return fecha.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
}

// RFC de persona física (4 letras) o moral (3 letras)
function esRfcValido(rfc) {
  return /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/.test(rfc);
}

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo);
}

// Dibujo de un código de barras de ejemplo (no sirve para pagar)
function trazoDeBarras() {
  let x = 4;
  let semilla = 7;
  let trazo = '';
  while (x < 294) {
    semilla = (semilla * 73 + 41) % 997;
    const ancho = 1.6 + (semilla % 4) * 1.3;
    trazo += `M${x.toFixed(1)} 0h${ancho.toFixed(1)}v78h-${ancho.toFixed(1)}z`;
    x += ancho + 1.8 + (semilla % 3) * 1.5;
  }
  return trazo;
}
