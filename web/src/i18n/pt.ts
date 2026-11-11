// Textos da página inicial. Todo número aqui vem do README e de ml/metrics.json.
export const pt = {
  meta: {
    title: "S.A.P.O. – Análise de peças processuais no navegador",
    description:
      "Analise peças processuais no navegador: ficha do processo, prazos em dias úteis, dados pessoais (LGPD) e Datajud. Grátis, sem cadastro e sem enviar o PDF.",
    keywords: [
      "análise de peças processuais",
      "classificação de documentos jurídicos",
      "cálculo de prazo processual",
      "prazo em dias úteis CPC",
      "anonimização LGPD",
      "consulta processual Datajud",
      "número CNJ",
      "OCR de PDF jurídico",
      "triagem de processos",
      "inteligência artificial jurídica",
    ],
    ogTitle: "Peças processuais analisadas no navegador",
    ogKicker: "S.A.P.O. · Sistema de Análise de Peças Offline",
    ogFooter: "Grátis · sem cadastro · o PDF não sai do seu dispositivo",
    appDescription:
      "Analisa peças processuais brasileiras no navegador: tipo de cada página, ficha do processo, prazos em dias úteis, dados pessoais (LGPD), resumo e consulta ao Datajud.",
  },
  nav: {
    skip: "Pular para o conteúdo",
    sections: [
      { id: "recursos", label: "Recursos" },
      { id: "privacidade", label: "Privacidade" },
      { id: "como-funciona", label: "Como funciona" },
      { id: "modelo", label: "Modelo" },
      { id: "perguntas", label: "Perguntas" },
    ],
    cta: "Analisar peça",
    home: "S.A.P.O., página inicial",
    language: "Idioma",
  },
  hero: {
    badge: "Grátis · sem cadastro · roda no seu navegador",
    h1: "A ficha do processo pronta, sem o PDF sair do seu computador.",
    lead:
      "O S.A.P.O. lê peças processuais direto no navegador: identifica o tipo de cada página, as partes, o dispositivo e os prazos com vencimento em dias úteis, encontra dados pessoais e gera um relatório em PDF.",
    ctaPrimary: "Analisar uma peça agora",
    ctaSample: "Testar com um exemplo",
    ctaGithub: "Ver no GitHub",
    langNote: "",
    trust: ["Nenhum arquivo é enviado", "Funciona offline após a primeira visita", "Código aberto, licença MIT"],
    imageAlt:
      "Ficha do processo gerada pelo S.A.P.O. a partir do documento de exemplo: natureza da peça, número CNJ e tribunal, partes e procuradores, dispositivo e prazo de 15 dias úteis com termo final.",
    chipDeadline: "15 dias úteis · termo final calculado",
    chipPrivacy: "CPF e e-mail mascarados",
  },
  problem: {
    kicker: "O problema",
    title: "Autos longos, prazo correndo e dados sensíveis em cada página",
    items: [
      {
        title: "Peças longas",
        text: "Encontrar o dispositivo, as partes e o valor da causa num PDF de dezenas de páginas consome o tempo que deveria ir para o caso.",
      },
      {
        title: "Prazos em dias úteis",
        text: "Contar o vencimento à mão, descontando fins de semana, feriados e recesso forense, é onde o erro costuma aparecer.",
      },
      {
        title: "Dados pessoais",
        text: "Autos trazem CPF, endereço e telefone. Enviar o PDF a um serviço online é expor dados protegidos pela LGPD.",
      },
    ],
  },
  features: {
    kicker: "O que faz",
    title: "Tudo o que a peça diz, organizado num quadro só",
    lead: "Envie um PDF (digital ou escaneado) ou cole o texto. O S.A.P.O. devolve:",
    items: [
      {
        title: "Ficha do processo",
        text: "Tipo da peça, número e tribunal pelo número CNJ, resultado da decisão, partes por polo, advogados com OAB, valores rotulados e linha do tempo.",
      },
      {
        title: "Prazos com vencimento",
        text: "Encontra prazos no texto e calcula o termo final a partir da intimação, em dias úteis (CPC, arts. 219, 220 e 224), com feriados nacionais e recesso forense.",
      },
      {
        title: "Triagem em lote",
        text: "Até 30 PDFs de uma vez, numa tabela com natureza da peça, dispositivo, número dos autos e prazos.",
      },
      {
        title: "Relatório em PDF",
        text: "Relatório de Análise Processual gerado no próprio navegador: identificação, partes, dispositivo, pedidos, prazos, valores, fundamentação, cronologia e síntese.",
      },
      {
        title: "Tipo de cada página",
        text: "Acórdão, Agravo em RE, Despacho, Petição de RE, Sentença ou Outros. Páginas seguidas do mesmo tipo viram uma peça.",
      },
      {
        title: "Dados pessoais e LGPD",
        text: "CPF e CNPJ validados pelo dígito verificador, e-mail, telefone, endereço, RG, CNH e PIS. Nota de exposição de 0 a 100 e texto anonimizado para baixar.",
      },
      {
        title: "Referências jurídicas",
        text: "Número CNJ, leis, artigos, súmulas, tribunais, datas e valores citados na peça.",
      },
      {
        title: "Resumo extrativo",
        text: "As frases mais centrais do texto, com peso maior para o dispositivo e os pedidos.",
      },
      {
        title: "OCR de PDF escaneado",
        text: "Reconhecimento de texto em português com tesseract.js, servido pelo próprio site, sem CDN.",
      },
      {
        title: "Andamento no Datajud",
        text: "Classe, assuntos, órgão julgador e todas as movimentações, com marcos destacados, tempo de tramitação e alerta de processo parado há mais de 90 dias.",
      },
      {
        title: "Atalho para os autos",
        text: "Identifica o sistema do tribunal (PJe, eproc, e-SAJ…), copia o número e abre a consulta pública certa. Você baixa o PDF e solta na análise.",
      },
      {
        title: "Funciona offline",
        text: "Depois da primeira visita, o site abre e analisa documentos sem internet. Só a consulta ao Datajud precisa de conexão.",
      },
    ],
  },
  privacy: {
    kicker: "Privacidade",
    title: "O PDF nunca sai do seu dispositivo",
    lead:
      "Não existe servidor que receba o documento. A proteção de dados está na forma como o produto funciona, não numa promessa do termo de uso.",
    deviceTitle: "No seu navegador",
    device: [
      "Leitura do PDF e OCR",
      "Classificação de cada página",
      "Partes, prazos, valores e referências",
      "Detecção e anonimização de dados pessoais",
      "Resumo e relatório em PDF",
    ],
    serverTitle: "No servidor",
    server: [
      "Só o número CNJ, e só quando você pede a consulta ao Datajud",
      "A rota valida o dígito verificador e consulta a API Pública do CNJ",
    ],
  },
  how: {
    kicker: "Como funciona",
    title: "Três passos, nenhum cadastro",
    steps: [
      { title: "Abra o analisador", text: "Direto no navegador, sem instalar nada e sem criar conta." },
      {
        title: "Solte os PDFs ou cole o texto",
        text: "Até 30 arquivos de uma vez, digitais ou escaneados. Tudo é processado no seu dispositivo.",
      },
      {
        title: "Leia a ficha e baixe o relatório",
        text: "Tipo da peça, partes, dispositivo, prazos com vencimento, dados pessoais e texto anonimizado, com relatório em PDF.",
      },
    ],
  },
  model: {
    kicker: "Modelo e resultados",
    title: "Treinado com páginas reais do STF",
    lead:
      "Regressão logística sobre TF-IDF (uni e bigramas, 30 mil termos), treinada com 149 mil páginas do VICTOR, conjunto de recursos extraordinários do STF rotulado por especialistas do tribunal (UnB/STF, LREC 2020). O modelo cabe em 1,4 MB e roda em TypeScript no navegador, sem biblioteca de ML.",
    caption: "F1 por página no conjunto de teste do VICTOR Small (95.526 páginas), mesma divisão do artigo original.",
    cols: { model: "Modelo", macro: "F1 macro", weighted: "F1 ponderado" },
    rows: ["S.A.P.O. (TF-IDF + regressão logística)", "SVM linear (artigo original)", "CNN (artigo original)"],
    perClassTitle: "F1 por classe",
    perClass: ["Acórdão", "Sentença", "Petição de RE", "Despacho", "Agravo em RE", "Outros"],
    priorTitle: "Por que o site trata as classes como igualmente prováveis",
    prior:
      "No teste, 89% das páginas são “Outros” (certidões, procurações), porque cada processo entra inteiro. No site você envia uma peça por vez, então a inferência supõe classes igualmente prováveis: o recall médio por classe sobe de 74,2 para 86,8, e o F1 macro nesse cenário fica em 57,6. Menos peças importantes passam despercebidas, ao custo de mais falsos positivos.",
  },
  limits: {
    kicker: "Limitações",
    title: "O que o S.A.P.O. não faz",
    items: [
      "“Agravo em RE” é a classe mais difícil (F1 de 56,8): é confundida com Petição de RE, como no artigo original.",
      "O modelo conhece as peças típicas de um recurso extraordinário. Contratos, pareceres e documentos de outras áreas não fazem parte das classes.",
      "O cálculo de prazo não inclui feriados estaduais e municipais nem as regras especiais de intimação do art. 231 do CPC.",
      "Partes, resultado, valores e prazos vêm de regras sobre o texto: ajudam na triagem, mas precisam de conferência.",
      "O Datajud leva de 30 a 50 segundos por consulta, tem limite de requisições e não inclui o STF.",
      "Não é aconselhamento jurídico, e a análise de dados pessoais não substitui uma avaliação de conformidade com a LGPD.",
    ],
  },
  faq: {
    kicker: "Perguntas frequentes",
    title: "Antes de começar",
    items: [
      {
        q: "O S.A.P.O. é gratuito? Precisa de cadastro?",
        a: "É gratuito e não pede cadastro nem login. O código é aberto, sob a licença MIT, e está no GitHub.",
      },
      {
        q: "Meu PDF é enviado para algum servidor?",
        a: "Não. Leitura, OCR, classificação, extração de dados e anonimização acontecem no seu navegador. A única exceção é a consulta ao Datajud, que envia só o número do processo.",
      },
      {
        q: "Como os prazos são calculados?",
        a: "O S.A.P.O. encontra o prazo no texto (por exemplo, “no prazo de 15 (quinze) dias”) e conta a partir da data de intimação que você informar, em dias úteis, conforme os arts. 219, 220 e 224 do CPC, com feriados nacionais e recesso forense. Feriados locais e o art. 231 não entram: confira o resultado.",
      },
      {
        q: "Quais tipos de peça ele reconhece?",
        a: "Acórdão, Agravo em RE, Despacho, Petição de RE, Sentença e Outros, as classes do conjunto VICTOR do STF. Contratos e pareceres não fazem parte do treino.",
      },
      {
        q: "Funciona com PDF escaneado?",
        a: "Sim. Quando a página não tem texto, o OCR em português roda automaticamente no navegador. Documentos longos escaneados demoram mais.",
      },
      {
        q: "Por que a consulta ao Datajud demora?",
        a: "A API Pública do CNJ leva de 30 a 50 segundos por consulta e tem limite de requisições. Se ela falhar, a tela explica o motivo e mostra como abrir os autos no tribunal para analisar o PDF.",
      },
      {
        q: "Funciona sem internet?",
        a: "Sim, depois da primeira visita ao analisador: um service worker guarda a página, o modelo e o OCR. Só a consulta ao Datajud precisa de conexão.",
      },
      {
        q: "Substitui a análise de um advogado?",
        a: "Não. É uma ferramenta de triagem: os resultados vêm de regras e de um modelo estatístico e precisam ser conferidos. Não é aconselhamento jurídico.",
      },
    ],
  },
  cta: {
    title: "Pronto para ler o próximo processo?",
    text: "Abra o analisador e solte um PDF. É grátis, não pede cadastro e o documento não sai do seu navegador.",
  },
  footer: {
    tagline: "Sistema de Análise de Peças Offline",
    madeBy: "Feito por",
    code: "Código no GitHub",
    license: "Licença MIT",
    notAdvice: "Ferramenta de triagem. Não é aconselhamento jurídico.",
    sources: "Fontes",
    victor: "Dados de treino: VICTOR (Luz de Araujo et al., LREC 2020)",
    tool: "Analisador",
  },
};

export type Dictionary = typeof pt;
