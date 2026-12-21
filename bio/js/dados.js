/* Página de links · DADOS PUBLICADOS (Clínica Pele e Olhos)
   Tudo o que aparece na página sai daqui. O painel edita uma cópia destes dados; publicar gera de novo o HTML.
   - Os blocos do meio aparecem na ordem da lista "blocos". Um bloco com visivel em false some da página, mas o
     texto dele continua neste arquivo: o que não pode ir ao ar sai daqui, não se esconde.
   - Nos títulos, a palavra entre asteriscos sai em itálico: "Onde eu *atuo.*".
   - Imagens: caminho relativo à página, com largura e altura reais.
   - Blocos disponíveis: frentes, sobre, cursos, videos, escritorio, servicos, agenda e redes.
   - Só o que é público e conferido: serviços da bio do oftalmologista e dos posts de 2026 da clínica; números da bio
     do Instagram e da ficha do Google; registros publicados pela clínica e pelo conselho. */
window.LK_DADOS = {
  versao: 1,
  chaves: { modo: 'l02-modo', vinheta: 'l02-vinheta', rascunho: 'l02-rascunho', entrou: 'l02-painel' },
  conselho: {"sigla":"CFM","simbolo":"i","aviso":"Publicidade médica (CFM): sem promessa de resultado, sem preço como chamariz e sem sensacionalismo; CRM sempre e, ao citar especialidade, o RQE.","rotuloRegistro":"CRM e RQE","dicaRegistro":"Obrigatório na publicidade médica: o CRM e, ao citar especialidade, o RQE; na clínica, o diretor técnico.","nomeCartao":"Cartão da clínica"},
  meta: { descricao: 'Clínica Pele e Olhos, oftalmologia e dermatologia em Vila Velha (ES): agendamento pelo WhatsApp, horário, endereço e redes.' },
  perfil: {
    tipo: 'marca',
    nome: 'Clínica Pele e Olhos',
    profissao: 'Oftalmologia e dermatologia',
    linha: 'Oftalmologia e dermatologia',
    local: 'Vila Velha · ES',
    registro: 'Diretor técnico: Dr. Leonardo Cravo, CRM-ES 16089, RQE 10969 (Oftalmologia)',
    retrato: { src: 'assets/retrato.webp', largura: 540, altura: 540, alt: 'O logo pele & olhos, em letras de metal dourado e cobre, na parede da recepção da clínica.' }
  },
  principal: {
    visivel: true,
    texto: 'Agende sua consulta',
    numero: '5527992442236',
    mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e gostaria de agendar uma consulta.'
  },
  blocos: [
    {
      id: 'olhos', tipo: 'servicos', visivel: true, indice: 'Olhos',
      etiqueta: 'Olhos', titulo: 'Cuidado com os *olhos.*',
      mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e quero agendar: {servico}.',
      acao: 'Agendar pelo WhatsApp',
      itens: [
        { nome: 'Consulta oftalmológica', texto: 'Com o Dr. Leonardo Cravo, oftalmologista · RQE 10969.' },
        { nome: 'Catarata', texto: '' },
        { nome: 'Retina cirúrgica', texto: '' },
        { nome: 'Cirurgia refrativa', texto: '' },
        { nome: 'Ceratocone e anel intraestromal', texto: '' }
      ]
    },
    {
      id: 'pele', tipo: 'servicos', visivel: true, indice: 'Pele',
      etiqueta: 'Pele', titulo: 'Cuidado com a *pele.*',
      mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e quero agendar: {servico}.',
      acao: 'Marcar pelo WhatsApp',
      itens: [
        { nome: 'Dermatologia clínica', texto: '' },
        { nome: 'Dermatologia estética', texto: 'Equipamentos da clínica: Sylfirm X, Laser ZYE + CO₂ Erbium e Oligio.' },
        { nome: 'Dermatologia cirúrgica', texto: '' }
      ]
    },
    {
      // o site institucional da clínica fica na raiz do mesmo endereço; esta página mora em /bio/
      id: 'escritorio', tipo: 'escritorio', visivel: true, indice: 'Site',
      etiqueta: 'A clínica', nome: 'Pele & Olhos', complemento: 'Clínica',
      texto: 'Oftalmologia e dermatologia no Centro de Vila Velha.',
      botao: 'Ver o site', link: '../index.html'
    },
    {
      id: 'agenda', tipo: 'agenda', visivel: true, indice: 'Agenda',
      etiqueta: 'Agenda', titulo: 'Quando e *onde.*',
      itens: [
        { rotulo: 'Segunda a sexta', valor: '08:00 às 19:00' },
        { rotulo: 'Telefone fixo', valor: '(27) 3535-3530' },
        { rotulo: 'WhatsApp', valor: '(27) 99244-2236' }
      ],
      endereco: 'Ed. Smart Office · Rua Henrique Moscoso, 863, sala 1103 · Centro, Vila Velha (ES)',
      botao: 'Agendar consulta', link: '',
      mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e gostaria de agendar uma consulta.',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Pele%20e%20Olhos%20Vila%20Velha',
      textoMapa: 'Como chegar'
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'Onde *acompanhar.*',
      itens: [
        { rede: 'Instagram', endereco: '@peleeolhos', seguidores: '', link: 'https://www.instagram.com/peleeolhos/' },
        { rede: 'Facebook', endereco: 'Pele e Olhos', seguidores: '', link: 'https://www.facebook.com/peleeolhos' }
      ]
    }
  ],
  chamada: {
    visivel: true,
    titulo: 'Fale com a *clínica.*',
    botao: 'Enviar mensagem'
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação da clínica.' }
};
