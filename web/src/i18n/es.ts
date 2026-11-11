import type { Dictionary } from "./pt";

export const es: Dictionary = {
  meta: {
    title: "S.A.P.O. – Análisis de escritos judiciales brasileños",
    description:
      "Analiza escritos judiciales brasileños en el navegador: ficha del caso, plazos en días hábiles, datos personales (LGPD) y Datajud. Gratis y sin subir el PDF.",
    keywords: [
      "análisis de documentos judiciales brasileños",
      "escritos procesales Brasil",
      "clasificación de documentos jurídicos",
      "cálculo de plazos procesales",
      "días hábiles CPC Brasil",
      "anonimización LGPD",
      "API Datajud",
      "número CNJ",
      "OCR jurídico en portugués",
      "inteligencia artificial jurídica",
    ],
    ogTitle: "Escritos judiciales brasileños, analizados en el navegador",
    ogKicker: "S.A.P.O. · Análisis de escritos procesales offline",
    ogFooter: "Gratis · sin registro · el PDF no sale de tu dispositivo",
    appDescription:
      "Analiza escritos judiciales brasileños en el navegador: tipo de cada página, ficha del caso, plazos en días hábiles, datos personales (LGPD), resumen y consulta a Datajud.",
  },
  nav: {
    skip: "Saltar al contenido",
    sections: [
      { id: "recursos", label: "Funciones" },
      { id: "privacidade", label: "Privacidad" },
      { id: "como-funciona", label: "Cómo funciona" },
      { id: "modelo", label: "Modelo" },
      { id: "perguntas", label: "Preguntas" },
    ],
    cta: "Analizar un escrito",
    home: "S.A.P.O., inicio",
    language: "Idioma",
  },
  hero: {
    badge: "Gratis · sin registro · funciona en tu navegador",
    h1: "La ficha del caso lista, sin que el PDF salga de tu computadora.",
    lead:
      "S.A.P.O. lee escritos judiciales brasileños directamente en el navegador: identifica el tipo de cada página, las partes, la parte dispositiva y los plazos con su vencimiento en días hábiles, detecta datos personales y genera un informe en PDF.",
    ctaPrimary: "Analizar un escrito ahora",
    ctaSample: "Probar con un ejemplo",
    ctaGithub: "Ver en GitHub",
    langNote: "Pensado para documentos judiciales brasileños en portugués. El analizador está en portugués.",
    trust: ["Ningún archivo se envía", "Funciona sin conexión tras la primera visita", "Código abierto, licencia MIT"],
    imageAlt:
      "Ficha del caso generada por S.A.P.O. a partir del documento de ejemplo: tipo de escrito, número CNJ y tribunal, partes y abogados, parte dispositiva y un plazo de 15 días hábiles con su vencimiento.",
    chipDeadline: "15 días hábiles · vencimiento calculado",
    chipPrivacy: "CPF y correo enmascarados",
  },
  problem: {
    kicker: "El problema",
    title: "Expedientes largos, plazos corriendo y datos sensibles en cada página",
    items: [
      {
        title: "Escritos extensos",
        text: "Encontrar la parte dispositiva, las partes y la cuantía en un PDF de decenas de páginas consume el tiempo que debería ir al caso.",
      },
      {
        title: "Plazos en días hábiles",
        text: "Calcular el vencimiento a mano, descontando fines de semana, feriados y el receso judicial, es justo donde aparecen los errores.",
      },
      {
        title: "Datos personales",
        text: "Los expedientes contienen CPF, domicilios y teléfonos. Subir ese PDF a un servicio en línea expone datos protegidos por la LGPD, la ley brasileña de protección de datos.",
      },
    ],
  },
  features: {
    kicker: "Qué hace",
    title: "Todo lo que dice el escrito, ordenado en un solo cuadro",
    lead: "Sube un PDF (digital o escaneado) o pega el texto. S.A.P.O. te devuelve:",
    items: [
      {
        title: "Ficha del caso",
        text: "Tipo de escrito, número y tribunal según el número CNJ, resultado de la decisión, partes por posición procesal, abogados con su matrícula (OAB), importes y cronología.",
      },
      {
        title: "Plazos con vencimiento",
        text: "Encuentra los plazos en el texto y calcula el vencimiento desde la notificación, en días hábiles (Código de Proceso Civil brasileño, arts. 219, 220 y 224), con feriados nacionales y receso judicial.",
      },
      {
        title: "Revisión en lote",
        text: "Hasta 30 PDF a la vez, en una tabla con tipo de escrito, parte dispositiva, número de expediente y plazos.",
      },
      {
        title: "Informe en PDF",
        text: "Un informe de análisis procesal generado en el propio navegador: identificación, partes, parte dispositiva, pretensiones, plazos, importes, fundamentos, cronología y síntesis.",
      },
      {
        title: "Tipo de cada página",
        text: "Sentencia de segunda instancia (acórdão), recurso contra la inadmisión del recurso extraordinario (agravo em RE), providencia de admisibilidad (despacho), escrito de recurso extraordinario, sentencia u otros. Las páginas seguidas del mismo tipo se agrupan en un solo escrito.",
      },
      {
        title: "Datos personales y LGPD",
        text: "CPF y CNPJ (identificaciones fiscales brasileñas) validados por su dígito verificador, correo, teléfono, domicilio, documento de identidad, licencia de conducir y PIS. Un índice de exposición de 0 a 100 y el texto anonimizado para descargar.",
      },
      {
        title: "Referencias jurídicas",
        text: "Números CNJ, leyes, artículos, súmulas (jurisprudencia consolidada), tribunales, fechas e importes citados en el escrito.",
      },
      {
        title: "Resumen extractivo",
        text: "Las frases más centrales del texto, con más peso para la parte dispositiva y las pretensiones.",
      },
      {
        title: "OCR de PDF escaneados",
        text: "Reconocimiento de texto en portugués con tesseract.js, servido por el propio sitio, sin CDN.",
      },
      {
        title: "Estado del proceso en Datajud",
        text: "Clase, materias, órgano juzgador y todas las actuaciones, con hitos destacados, tiempo de tramitación y alerta cuando el proceso lleva más de 90 días sin movimiento.",
      },
      {
        title: "Acceso directo al expediente",
        text: "Identifica el sistema electrónico del tribunal (PJe, eproc, e-SAJ…), copia el número y abre la consulta pública correcta. Tú descargas el PDF y lo sueltas en el analizador.",
      },
      {
        title: "Funciona sin conexión",
        text: "Después de la primera visita, el sitio abre y analiza documentos sin internet. Solo la consulta a Datajud necesita conexión.",
      },
    ],
  },
  privacy: {
    kicker: "Privacidad",
    title: "El PDF nunca sale de tu dispositivo",
    lead:
      "No existe un servidor que reciba el documento. La protección de datos está en cómo funciona el producto, no en una promesa de los términos de uso.",
    deviceTitle: "En tu navegador",
    device: [
      "Lectura del PDF y OCR",
      "Clasificación de cada página",
      "Partes, plazos, importes y referencias",
      "Detección y anonimización de datos personales",
      "Resumen e informe en PDF",
    ],
    serverTitle: "En el servidor",
    server: [
      "Solo el número CNJ, y solo cuando pides la consulta a Datajud",
      "La ruta valida el dígito verificador y consulta la API pública del CNJ",
    ],
  },
  how: {
    kicker: "Cómo funciona",
    title: "Tres pasos, sin registro",
    steps: [
      { title: "Abre el analizador", text: "Directamente en el navegador, sin instalar nada ni crear una cuenta." },
      {
        title: "Suelta los PDF o pega el texto",
        text: "Hasta 30 archivos a la vez, digitales o escaneados. Todo se procesa en tu dispositivo.",
      },
      {
        title: "Lee la ficha y descarga el informe",
        text: "Tipo de escrito, partes, parte dispositiva, plazos con vencimiento, datos personales y texto anonimizado, con un informe en PDF.",
      },
    ],
  },
  model: {
    kicker: "Modelo y resultados",
    title: "Entrenado con páginas reales del Supremo Tribunal Federal",
    lead:
      "Regresión logística sobre TF-IDF (unigramas y bigramas, 30.000 términos), entrenada con 149.000 páginas de VICTOR, un conjunto de recursos extraordinarios del Supremo Tribunal Federal (STF) de Brasil etiquetado por especialistas del propio tribunal (UnB/STF, LREC 2020). El modelo ocupa 1,4 MB y se ejecuta en TypeScript en el navegador, sin bibliotecas de ML.",
    caption: "F1 por página en el conjunto de prueba de VICTOR Small (95.526 páginas), con la misma división que el artículo original.",
    cols: { model: "Modelo", macro: "F1 macro", weighted: "F1 ponderado" },
    rows: ["S.A.P.O. (TF-IDF + regresión logística)", "SVM lineal (artículo original)", "CNN (artículo original)"],
    perClassTitle: "F1 por clase",
    perClass: ["Acórdão", "Sentencia", "Escrito de RE", "Providencia (despacho)", "Agravo em RE", "Otros"],
    priorTitle: "Por qué el sitio trata todas las clases como igual de probables",
    prior:
      "En la prueba, el 89 % de las páginas son “Otros” (certificaciones, poderes), porque cada proceso entra completo. En el sitio envías un escrito a la vez, así que la inferencia supone clases igual de probables: el recall medio por clase sube de 74,2 a 86,8 y el F1 macro en ese escenario queda en 57,6. Se escapan menos documentos importantes, a cambio de más falsos positivos.",
  },
  limits: {
    kicker: "Limitaciones",
    title: "Lo que S.A.P.O. no hace",
    items: [
      "“Agravo em RE” (recurso contra la inadmisión del recurso extraordinario) es la clase más difícil (F1 de 56,8): se confunde con el escrito de recurso extraordinario, como en el artículo original.",
      "El modelo conoce los escritos típicos de un recurso extraordinario. Contratos, dictámenes y documentos de otras áreas no forman parte de sus clases.",
      "El cálculo de plazos no incluye feriados estatales ni municipales, ni las reglas especiales de notificación del art. 231 del Código de Proceso Civil.",
      "Partes, resultado, importes y plazos salen de reglas aplicadas al texto: sirven para la revisión inicial, pero hay que verificarlos.",
      "Datajud tarda de 30 a 50 segundos por consulta, tiene límite de solicitudes y no incluye al Supremo Tribunal Federal (STF).",
      "Solo lee documentos brasileños en portugués. No es asesoramiento jurídico, y la revisión de datos personales no sustituye una evaluación de cumplimiento de la LGPD.",
    ],
  },
  faq: {
    kicker: "Preguntas frecuentes",
    title: "Antes de empezar",
    items: [
      {
        q: "¿S.A.P.O. es gratis? ¿Necesito registrarme?",
        a: "Es gratis y no pide registro ni inicio de sesión. El código es abierto, bajo licencia MIT, y está en GitHub.",
      },
      {
        q: "¿Mi PDF se envía a algún servidor?",
        a: "No. La lectura, el OCR, la clasificación, la extracción de datos y la anonimización ocurren en tu navegador. La única excepción es la consulta a Datajud, que envía solo el número del proceso.",
      },
      {
        q: "¿Funciona con documentos de otros países o en español?",
        a: "No. S.A.P.O. está pensado para documentos judiciales brasileños en portugués: el modelo se entrenó con páginas del Supremo Tribunal Federal y los plazos siguen el Código de Proceso Civil brasileño.",
      },
      {
        q: "¿Cómo se calculan los plazos?",
        a: "S.A.P.O. encuentra el plazo en el texto (por ejemplo, “no prazo de 15 (quinze) dias”) y cuenta desde la fecha de notificación que indiques, en días hábiles, según los arts. 219, 220 y 224 del Código de Proceso Civil brasileño, con feriados nacionales y receso judicial. Los feriados locales y el art. 231 no se consideran: verifica el resultado.",
      },
      {
        q: "¿Qué tipos de escrito reconoce?",
        a: "Acórdão (sentencia de segunda instancia), agravo em RE, despacho (providencia de admisibilidad), escrito de recurso extraordinario, sentencia y otros: las clases del conjunto VICTOR del STF.",
      },
      {
        q: "¿Por qué tarda la consulta a Datajud?",
        a: "La API pública del CNJ tarda de 30 a 50 segundos por consulta y tiene límite de solicitudes. Si falla, la pantalla explica el motivo y muestra cómo abrir el expediente en el tribunal para analizar el PDF.",
      },
      {
        q: "¿Funciona sin internet?",
        a: "Sí, después de la primera visita al analizador: un service worker guarda la página, el modelo y el OCR. Solo la consulta a Datajud necesita conexión.",
      },
      {
        q: "¿Sustituye la revisión de un abogado?",
        a: "No. Es una herramienta de revisión inicial: los resultados salen de reglas y de un modelo estadístico y hay que verificarlos. No es asesoramiento jurídico.",
      },
    ],
  },
  cta: {
    title: "¿Listo para leer el próximo expediente?",
    text: "Abre el analizador y suelta un PDF. Es gratis, no pide registro y el documento no sale de tu navegador.",
  },
  footer: {
    tagline: "Sistema de análisis de escritos procesales offline",
    madeBy: "Hecho por",
    code: "Código en GitHub",
    license: "Licencia MIT",
    notAdvice: "Herramienta de revisión inicial. No es asesoramiento jurídico.",
    sources: "Fuentes",
    victor: "Datos de entrenamiento: VICTOR (Luz de Araujo et al., LREC 2020)",
    tool: "Analizador (en portugués)",
  },
};
