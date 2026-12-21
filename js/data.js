/* Clínica Pele e Olhos · conteúdo do site
   Tudo o que os cuidados, o detalhe e o formulário de agendamento mostram sai daqui.
   Para mudar um texto, um cuidado, o horário ou um telefone, edite só este arquivo. */
window.PO = {
  marca: 'Clínica Pele e Olhos',
  whatsapp: '5527992442236',
  whatsappTexto: '(27) 99244-2236',
  fixo: { texto: '(27) 3535-3530', tel: '+552735353530' },
  mapa: 'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Pele%20e%20Olhos%20Vila%20Velha',

  /* Horário de Brasília. 0 = domingo … 6 = sábado: [abre, fecha] */
  fuso: 'America/Sao_Paulo',
  horas: { 1: ['08:00', '19:00'], 2: ['08:00', '19:00'], 3: ['08:00', '19:00'], 4: ['08:00', '19:00'], 5: ['08:00', '19:00'] },

  /* Mensagem pronta do WhatsApp: {servico} vira o nome do cuidado */
  mensagem: 'Olá! Vim pelo site da Clínica Pele e Olhos e gostaria de agendar: {servico}.',

  capitulos: [
    { id: 'pele', nome: 'Pele', area: 'Dermatologia', palavra: 'pele' },
    { id: 'olhos', nome: 'Olhos', area: 'Oftalmologia', palavra: 'olhos' }
  ],

  servicos: [
    {
      id: 'dermatologia-clinica', cap: 'pele', nome: 'Dermatologia clínica',
      curto: 'A saúde da pele e dos cabelos, da consulta ao tratamento.',
      texto: 'Manchas ou pintas que mudaram, queda de cabelo, coceira, acne que não melhora: o cuidado começa pela consulta, e o tratamento é indicado a partir dela.',
      pontos: ['Pintas e manchas que mudaram', 'Queda de cabelo', 'Acne, coceiras e irritações']
    },
    {
      id: 'dermatologia-estetica', cap: 'pele', nome: 'Dermatologia estética',
      curto: 'Tratamentos para a qualidade da pele, com os equipamentos da clínica.',
      texto: 'Os tratamentos estéticos também começam por uma avaliação. A partir dela, o protocolo e o equipamento são escolhidos para cada pele.',
      pontos: ['Sylfirm X, radiofrequência microagulhada', 'Laser ZYE + CO₂ Erbium', 'Oligio'],
      equipamentos: ['Sylfirm X', 'Laser ZYE + CO₂ Erbium', 'Oligio']
    },
    {
      id: 'dermatologia-cirurgica', cap: 'pele', nome: 'Dermatologia cirúrgica',
      curto: 'Procedimentos cirúrgicos na pele, indicados na consulta.',
      texto: 'Quando a pele pede um procedimento cirúrgico, a indicação sai da consulta, que define o procedimento e os cuidados de preparo e de recuperação.',
      pontos: ['Indicação feita na consulta']
    },
    {
      id: 'consulta-oftalmologica', cap: 'olhos', nome: 'Consulta oftalmológica',
      curto: 'O ponto de partida para cuidar da visão.',
      texto: 'Na consulta, o oftalmologista examina os olhos e, se for preciso, pede exames e indica o tratamento. É também o caminho para as cirurgias da clínica.',
      pontos: ['Com o Dr. Leonardo Cravo, oftalmologista', 'CRM-ES 16089 · RQE 10969']
    },
    {
      id: 'catarata', cap: 'olhos', nome: 'Catarata',
      curto: 'Avaliação e cirurgia da catarata.',
      texto: 'A catarata deixa opaco o cristalino, a lente natural do olho, e a visão fica embaçada. O tratamento é cirúrgico e é indicado depois da avaliação.',
      pontos: ['Com o Dr. Leonardo Cravo, oftalmologista', 'Cirurgia indicada depois da avaliação']
    },
    {
      id: 'retina-cirurgica', cap: 'olhos', nome: 'Retina cirúrgica',
      curto: 'Avaliação e cirurgia da retina.',
      texto: 'A retina é a camada do fundo do olho que capta as imagens. Algumas doenças dela são tratadas com cirurgia, indicada depois dos exames.',
      pontos: ['Com o Dr. Leonardo Cravo, oftalmologista', 'Exames antes da indicação']
    },
    {
      id: 'cirurgia-refrativa', cap: 'olhos', nome: 'Cirurgia refrativa',
      curto: 'Cirurgia para miopia, hipermetropia e astigmatismo.',
      texto: 'É a cirurgia que trata o grau. Os exames mostram se os olhos podem passar por ela, e a indicação depende deles.',
      pontos: ['Miopia, hipermetropia e astigmatismo', 'Indicação a partir dos exames']
    },
    {
      id: 'ceratocone', cap: 'olhos', nome: 'Ceratocone e anel intraestromal',
      curto: 'Acompanhamento do ceratocone e implante do anel.',
      texto: 'No ceratocone, a córnea fica mais fina e toma a forma de um cone, e a visão perde nitidez. O anel intraestromal é uma das formas de tratamento, indicada depois dos exames.',
      pontos: ['Com o Dr. Leonardo Cravo, oftalmologista', 'Anel indicado depois dos exames']
    }
  ],

  /* Série "5 sinais de que você deve marcar sua consulta dermatológica", do Instagram da clínica (texto da própria clínica) */
  sinais: [
    { n: '01', titulo: 'Manchas ou pintas diferentes', texto: 'Mudança de cor, formato ou tamanho pode ser sinal de alerta e <b>precisa ser avaliada.</b>' },
    { n: '02', titulo: 'Queda de cabelo excessiva', texto: 'Se os fios estão caindo mais que o normal, é importante <b>investigar</b> a causa e iniciar o tratamento.' },
    { n: '03', titulo: 'Coceiras e irritações', texto: 'Lesões que <b>não cicatrizam</b>, descamações ou vermelhidão podem indicar doenças de pele.' },
    { n: '04', titulo: 'Acne persistente', texto: 'Quando não melhora com cuidados básicos ou deixa marcas, precisa de <b>acompanhamento profissional.</b>' },
    { n: '05', titulo: 'Check-up preventivo', texto: 'Mesmo sem sintomas, consultas regulares ajudam a <b>manter a pele saudável</b> e prevenir doenças.' }
  ],

  /* Formulário: dias e períodos que a pessoa pode preferir (a clínica confirma o horário) */
  dias: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'],
  periodos: [
    { id: 'manha', nome: 'Manhã', faixa: 'das 8h ao meio-dia' },
    { id: 'tarde', nome: 'Tarde', faixa: 'do meio-dia às 19h' }
  ]
};
