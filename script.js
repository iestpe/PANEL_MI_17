function mostrarNumero(num) {
  const texto = convertirNumeroALetras(num);
  const resultado = document.getElementById("resultado");
  resultado.textContent = texto.toUpperCase();

  // ✅ BOTÓN ÚNICO: solo aparece si el instrumento tiene una página
  const contBtn = document.getElementById("botonAccion");
  const linkBtn = document.getElementById("linkAccion");

  // Ocultar por defecto
  contBtn.style.display = "none";
  linkBtn.href = "#";

  // Mostrar según el número clickeado
  if (num === 9) {
    contBtn.style.display = "block";
    linkBtn.href = "PANEL_DE_CONTROL_DE_PILOTO_AUTOMATICO.html";
  } else if (num === 24) {
    contBtn.style.display = "block";
    linkBtn.href = "SELECTOR_DE_CANTIDAD_DE_COMBUSTIBLE.html";
  }
    else if (num === 25) {
    contBtn.style.display = "block";
    linkBtn.href = "indicador_de_cantidad_de_combutible.html";
  }

 else if (num === 27) {
    contBtn.style.display = "block";
    linkBtn.href = "VARIOMETRO.html";
  }

else if (num === 42) {
    contBtn.style.display = "block";
    linkBtn.href = "VARIOMETRO.html";
  }




}

function convertirNumeroALetras(n) {
  const numeros = {
    2: "INDICADOR TRIPLE UIE-3K TEMPERATURA DE ACEITE DE LA CAJA INTERMEDIA Y DE COLA Y PRESIÓN DE ACEITE DE LA CTP",
    3: "INDICADOR DE TEMPERATURA DE ACEITE DE LA CTP",
    4: "INDICADOR DE PRESIÓN Y TEMPERATURA DE ACEITE DEL MOTOR IZQUIERDO.",
    5: "INDICADOR DE PRESIÓN Y TEMPERATURA DE ACEITE DEL MOTOR DERECHO.",
    6: "INDICADOR NULO IN-4 DEL PILOTO AUTOMÁTICO.",
    7: "UNIDAD DE CONTROL BU-32 DEL SISTEMA LIMITADOR DE PASO DEL ROTOR DE COLA SPUU-52.",
    8: "INTERRUPTOR DE CONTROL VHF",
    9: "PANEL DE CONTROL DE PILOTO AUTOMATICO",
    10: "CONTROL DE PANEL DE RADIO P-863 ",
    11: "PANEL DE INTERRUPTORES",
    12: "PANEL DE MANDO DE LOS REGULADORES ELECTRONICO ERD DE LOS MOTORES",
    13: "INDICADOR DE COORDENADAS (BLOCK N° 8 DEL SISTEMA DOPPLER/DISS-15)",
    14: "INDICADOR DE TEMPERATURA DE LA CABINA DE CARGA",
    15: "INTERRUPTOR DE LUZ DE BUSQUEDA DEL COPILOTO",

    20: "ALTIMETRO BD-10K",
    21: "VELOCIMETRO US-450K",
    22: "RELOJ A4C'1",
    23: "INDICADOR DE RUMBO GMK-1A ",
    24: "SELECTOR DE CANTIDAD DE COMBUSTIBLE",
    25: "INDICADOR DE COMBUSTIBLE SKES-2027B",
    26: "HORIZONTE ARTIFICIAL AGB-3K",
    27: "VARIOMETRO BAR 10MK",
    28: "INDICADOR DE ÁNGULO DE DESVIACIÓN Y VELOCIDAD RESPECTO A TIERRA (BLOCK N° 7 DEL SISTEMA DOPPLER/DISS-15)",
    29: "ALTIMETRO BD-10K ",

    30: "INDICADOR DE ANGULO DE PASO",
    31: "INDICADOR DE RUMBO GMK-1A",
    32: "INTERRUPTOR DE SISTEMA ARK-9 Y ARK-UD",
    33: "INDICADOR DE TEMPERATURA DE GASES DEL MOTOR 2UT-6K",
    34: "HORIZONTE ARTIFICIAL AGB-3K",
    35: "RADIO ALTIMETRO A-037",
    36: "ALTIMETRO BD-10K",
    37: "INDICADOR DE VUELO ESTACIONARIO Y BAJAS VELOCIDADES DEL SISTEMA DOPPLER/DIS- 15",
    38: "INDICADOR DE RPM DEL ROTOR PRINCIPAL ITE-1T",
    39: "VELOCIMETRO US-450K",
    40: "INDICADOR DE RPM DE LOS MOTORES ITE-2T",
    41: "INDICADOR DE GIROS Y VIRAJES",
    42: "VARIÓMETRO (CLIMB) BAR-10MK",
    43: "INDICADOR DE REGÍMENES R117M",
    44: "LUCES DE AVISO DE BAJA DE LOS MOTORES Y REGULADORES ELECTRONICOS DE LOS MOTORES",
    45: "LUCES DE AVISO",
    46: "INTERRUPTOR DE LUZ DE BUSQUEDA DEL PILOTO",
    47: "SELECTOR DEL SISTEMA PITOT ESTATICO"
  };

  return numeros[n] || n.toString();
}