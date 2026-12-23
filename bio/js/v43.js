/* v4.3 · o caminho de dúvida leva o nome do último serviço aberto na mensagem (continua um link só);
   o link é procurado a cada abertura, porque o painel pode montar a página de novo */
(function () {
  var frase = 'Olá! Vim pela página da Clínica Pele e Olhos e tenho uma dúvida sobre ';
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d || !d.matches || !d.matches('details.serv') || !d.open) return;
    var link = document.getElementById('duvida');
    var nome = d.getAttribute('data-servico');
    if (!link || !nome) return;
    var inicio = link.getAttribute('href').split('?text=')[0];
    link.setAttribute('href', inicio + '?text=' + encodeURIComponent(frase + nome + '.'));
  }, true);
})();
