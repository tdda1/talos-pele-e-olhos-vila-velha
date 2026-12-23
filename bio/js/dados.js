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
      etiqueta: 'Olhos', titulo: 'Saúde dos *olhos.*',
      // o cartão abre o conteúdo do serviço na própria página; o WhatsApp fica fora do cartão
      acao: 'Toque para ver como funciona',
      itens: [
        { nome: 'Consulta oftalmológica', texto: 'Com o Dr. Leonardo Cravo, oftalmologista · RQE 10969.',
          oque: 'A avaliação completa da visão e da saúde dos olhos.',
          paraquem: 'Quem precisa de óculos ou lentes, sente desconforto nos olhos ou quer fazer a revisão anual.',
          como: 'Conversa, medida do grau e exame do fundo do olho; ao final, o médico explica os próximos passos.' },
        { nome: 'Catarata', texto: '',
          oque: 'O cristalino, a lente natural do olho, fica opaco com o tempo.',
          paraquem: 'Quem nota a visão embaçada, ofuscamento à noite ou troca de grau com frequência.',
          como: 'A consulta confirma o diagnóstico; quando indicada, a cirurgia troca o cristalino por uma lente artificial.' },
        { nome: 'Retina cirúrgica', texto: '',
          oque: 'O cuidado das doenças da retina, o fundo do olho.',
          paraquem: 'Quem tem descolamento, buraco macular, sangramento no olho ou foi encaminhado por outro médico.',
          como: 'Exames de imagem mostram a retina; o tratamento é definido na consulta, caso a caso.' },
        { nome: 'Cirurgia refrativa', texto: '',
          oque: 'A correção de miopia, hipermetropia e astigmatismo com laser.',
          paraquem: 'Quem tem o grau estável e quer depender menos dos óculos.',
          como: 'Exames da córnea dizem se a cirurgia é indicada; a decisão é tomada junto com o médico.' },
        { nome: 'Ceratocone e anel intraestromal', texto: '',
          oque: 'O ceratocone afina a córnea e muda o formato dela, como um cone.',
          paraquem: 'Quem tem a visão distorcida, troca muito de grau ou já tem o diagnóstico.',
          como: 'O mapa da córnea acompanha a evolução; o anel intraestromal é um dos tratamentos, indicado na consulta.' }
      ]
    },
    {
      id: 'pele', tipo: 'servicos', visivel: true, indice: 'Pele',
      etiqueta: 'Pele', titulo: 'Cuidado com a *pele.*',
      acao: 'Toque para saber mais',
      // um caminho só de dúvida, depois da lista; leva o nome do último serviço aberto
      duvida: { texto: 'Tirar uma dúvida pelo WhatsApp', mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e tenho uma dúvida sobre um tratamento.' },
      itens: [
        { nome: 'Dermatologia clínica', texto: '',
          oque: 'O cuidado da pele, do cabelo e das unhas.',
          paraquem: 'Quem tem acne, manchas, alergias, queda de cabelo ou quer examinar pintas.',
          como: 'Consulta com exame da pele; o tratamento é explicado e acompanhado nos retornos.' },
        { nome: 'Dermatologia estética', texto: 'Equipamentos da clínica: Sylfirm X, Laser ZYE + CO₂ Erbium e Oligio.',
          oque: 'Tratamentos para a qualidade da pele.',
          paraquem: 'Quem quer cuidar de manchas, textura, flacidez ou cicatrizes.',
          como: 'O plano é montado na consulta, depois da avaliação da pele.' },
        { nome: 'Dermatologia cirúrgica', texto: '',
          oque: 'Pequenas cirurgias na pele, feitas na clínica.',
          paraquem: 'Quem precisa retirar pintas, cistos ou lipomas.',
          como: 'Com anestesia local, quando indicada; o material retirado pode seguir para análise.' }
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
      botao: 'Consultar horários livres', link: '',
      mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e quero saber os próximos horários livres.',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Pele%20e%20Olhos%20Vila%20Velha',
      textoMapa: 'Como chegar'
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'Acompanhe a *rotina.*',
      itens: [
        { rede: 'Instagram', endereco: '@peleeolhos', seguidores: '', link: 'https://www.instagram.com/peleeolhos/' },
        { rede: 'Facebook', endereco: 'Pele e Olhos', seguidores: '', link: 'https://www.facebook.com/peleeolhos' }
      ]
    }
  ],
  chamada: {
    visivel: true,
    titulo: 'Sua consulta começa por aqui.',
    subtitulo: 'Somos 5 estrelas no Google.',
    botao: 'Falar com a recepção',
    mensagem: 'Olá! Vim pela página da Clínica Pele e Olhos e quero falar com a recepção.'
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação da clínica.' }
};
