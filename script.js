"use strict";

// Você é o suporte: simulação de um plantão de suporte técnico.
// A fila, a pontuação e o relatório final vivem neste arquivo.

// Os chamados do plantão. Prioridade: 4 crítica, 3 alta, 2 média, 1 baixa.
// Em cada chamado, só uma opção é o procedimento certo para começar.
var CHAMADOS = [
  {
    numero: 1042, nome: "Marcos", setor: "Financeiro", prioridade: 2,
    resumo: "Internet caiu só no meu computador",
    mensagem: "Bom dia. A internet caiu aqui no meu computador, mas o pessoal do meu lado está navegando normal. Já reiniciei a máquina e continua sem rede. Preciso enviar a planilha de fechamento até o almoço.",
    opcoes: [
      { texto: "Verificar o cabo de rede atrás do computador e a luz de link da placa de rede, antes de qualquer outra coisa.", certa: true },
      { texto: "Reiniciar o roteador principal da empresa para a rede voltar para todo mundo.", certa: false },
      { texto: "Formatar o computador, porque problema de rede geralmente é o sistema corrompido.", certa: false },
      { texto: "Pedir para ele esperar, porque se os outros estão navegando, a rede está normal e deve voltar sozinha.", certa: false }
    ],
    explicacao: "Se só um computador está sem rede e os vizinhos navegam, o problema é local: cabo desconectado, porta do switch ou placa de rede. O primeiro passo é físico — conferir cabo e luz de link — antes de mexer na infraestrutura que atende todo mundo.",
    acerto: "Era o cabo de rede mal encaixado atrás da máquina. Link restabelecido e planilha enviada antes do almoço."
  },
  {
    numero: 1043, nome: "Dona Cida", setor: "Recepção", prioridade: 1,
    resumo: "Mouse sem fio parou de funcionar",
    mensagem: "Oi, meu mouse parou do nada no meio da manhã. Ontem estava funcionando. O teclado, que também é sem fio, continua normal. Estou usando só o Tab para me virar aqui na recepção.",
    opcoes: [
      { texto: "Verificar a bateria ou pilha do mouse e conferir a conexão, seja pelo receptor USB ou pelo Bluetooth.", certa: true },
      { texto: "Comprar um mouse novo e descartar o atual, porque mouse sem fio não tem conserto.", certa: false },
      { texto: "Reinstalar o Windows para o sistema reconhecer o mouse de novo.", certa: false },
      { texto: "Trocar a senha do Wi-Fi da empresa, porque o mouse pode ter perdido a conexão com a rede.", certa: false }
    ],
    explicacao: "Mouse sem fio que para de repente, com o teclado funcionando, pede primeiro a verificação mais simples: bateria ou pilha e a conexão com o computador, seja por receptor USB bem encaixado ou por pareamento Bluetooth. Nem todo mouse sem fio usa receptor USB, e nenhum deles depende do Wi-Fi da empresa para funcionar.",
    acerto: "Bateria verificada e conexão restabelecida. O mouse voltou a responder e a recepção seguiu trabalhando."
  },
  {
    numero: 1044, nome: "Equipe de vendas", setor: "Comercial", prioridade: 4,
    resumo: "Sistema de vendas fora do ar para todo mundo",
    mensagem: "O sistema de vendas parou para a equipe inteira, são oito pessoas sem conseguir registrar pedido. A tela fica carregando e dá erro de conexão. Tem cliente esperando retorno de orçamento agora.",
    opcoes: [
      { texto: "Tratar como incidente maior: confirmar o alcance, comunicar a equipe e escalar para quem administra o servidor, registrando horário e sintomas.", certa: true },
      { texto: "Formatar o computador de quem abriu o chamado, para testar se o sistema volta naquele ponto.", certa: false },
      { texto: "Pedir para cada vendedor reiniciar a máquina ao mesmo tempo e tentar de novo.", certa: false },
      { texto: "Atender os outros chamados primeiro e deixar esse por último, porque problema de sistema costuma se resolver sozinho.", certa: false }
    ],
    explicacao: "Quando o sistema para para todo mundo, não é problema de um computador: é incidente maior. O suporte confirma o alcance, comunica quem está parado e escala com registro de horário e sintomas — isso acelera a correção e evita oito pessoas testando no escuro.",
    acerto: "Incidente escalado com registro completo. A equipe foi avisada do prazo e o sistema voltou sem perda de pedidos."
  },
  {
    numero: 1045, nome: "Juliana", setor: "RH", prioridade: 3,
    resumo: "Conta bloqueada, não consigo entrar",
    mensagem: "Tentei entrar no computador umas quatro vezes e agora aparece que minha conta foi bloqueada. Tenho entrevista com candidato daqui a pouco e preciso acessar os currículos na pasta do RH.",
    opcoes: [
      { texto: "Confirmar a identidade dela pelo procedimento da empresa, desbloquear a conta e orientar sobre a senha, sem nunca pedir a senha dela.", certa: true },
      { texto: "Pedir a senha dela por mensagem para testar o login daqui e ver onde está o erro.", certa: false },
      { texto: "Criar uma conta nova com senha simples, tipo 123456, para ela entrar rápido.", certa: false },
      { texto: "Dar permissão de administradora para a conta dela, assim ela nunca mais fica bloqueada.", certa: false }
    ],
    explicacao: "Conta bloqueada depois de tentativas erradas é proteção funcionando. O procedimento é confirmar a identidade, desbloquear e orientar — suporte nunca pede a senha do usuário, e senha simples ou privilégio de administrador criam um problema maior que o bloqueio.",
    acerto: "Conta desbloqueada após confirmação de identidade. Juliana acessou os currículos a tempo da entrevista."
  },
  {
    numero: 1046, nome: "Roberto", setor: "Logística", prioridade: 2,
    resumo: "Impressora não imprime, fila travada",
    mensagem: "Mandei imprimir as etiquetas de expedição e nada sai. Na fila da impressora tem uns quinze documentos parados, o primeiro está lá desde ontem. A impressora está ligada e com papel.",
    opcoes: [
      { texto: "Cancelar o documento travado no início da fila, limpar a fila e reiniciar o serviço de impressão.", certa: true },
      { texto: "Desligar a impressora da tomada e ligar de novo várias vezes até ela puxar o papel.", certa: false },
      { texto: "Instalar a impressora de novo em todos os computadores do setor.", certa: false },
      { texto: "Mandar imprimir mais uma vez por cima, que uma hora a fila anda.", certa: false }
    ],
    explicacao: "Um documento corrompido no início da fila trava todos os outros. Limpar a fila e reiniciar o spooler (serviço de impressão) resolve a maioria dos casos sem tocar nos computadores do setor.",
    acerto: "Fila limpa e spooler reiniciado. As etiquetas de expedição saíram em seguida."
  },
  {
    numero: 1047, nome: "Fernanda", setor: "Marketing", prioridade: 2,
    resumo: "E-mails pararam de sair do Outlook",
    mensagem: "Meus e-mails ficam presos na caixa de saída desde ontem. Recebo normalmente, mas nada do que envio sai. Apareceu um aviso de caixa de correio cheia que eu ignorei, pode ser isso?",
    opcoes: [
      { texto: "Verificar o tamanho da caixa de correio, arquivar mensagens antigas e liberar espaço para o envio voltar.", certa: true },
      { texto: "Criar um e-mail novo para ela e abandonar a caixa antiga com tudo dentro.", certa: false },
      { texto: "Desativar o antivírus, porque ele costuma segurar e-mail na saída.", certa: false },
      { texto: "Pedir para ela reenviar tudo de novo, várias vezes, até o servidor aceitar.", certa: false }
    ],
    explicacao: "O aviso de caixa cheia é a pista principal: ao atingir a cota, o serviço de e-mail pode restringir o envio, o recebimento ou ambos, conforme a plataforma e a configuração da conta. Verificar o tamanho da caixa, arquivar o histórico e liberar espaço trata a causa sem perder mensagens nem criar conta nova.",
    acerto: "Caixa arquivada e espaço liberado. Os e-mails presos saíram de uma vez."
  },
  {
    numero: 1048, nome: "Seu Antônio", setor: "Diretoria", prioridade: 3,
    resumo: "Monitor sem imagem na sala de reunião",
    mensagem: "A reunião com o cliente começa em vinte minutos e o monitor grande da sala não mostra imagem nenhuma. O notebook está ligado e a luz do monitor também. Ontem funcionou na apresentação da manhã.",
    opcoes: [
      { texto: "Conferir o cabo HDMI nas duas pontas e a entrada selecionada no monitor.", certa: true },
      { texto: "Trocar o monitor da sala por um novo, porque tela preta é defeito de painel.", certa: false },
      { texto: "Formatar o notebook antes da reunião para garantir que não é vírus.", certa: false },
      { texto: "Avisar que a reunião terá que ser sem apresentação, porque suporte não resolve em vinte minutos.", certa: false }
    ],
    explicacao: "Monitor ligado e sem imagem, tendo funcionado ontem, costuma ser cabo solto ou entrada trocada — alguém usou outra fonte e não voltou. Conferir cabo e entrada leva um minuto e resolve a maioria dos casos.",
    acerto: "Era a entrada do monitor, que estava em outra fonte. Imagem de volta com quinze minutos de folga."
  },
  {
    numero: 1049, nome: "Camila", setor: "Financeiro", prioridade: 3,
    resumo: "E-mail estranho pedindo para confirmar a senha",
    mensagem: "Recebi um e-mail dizendo que minha conta será desativada hoje se eu não confirmar a senha em um link. O remetente parece o suporte, mas o endereço é meio esquisito. Não cliquei em nada ainda. O que eu faço?",
    opcoes: [
      { texto: "Orientar a não clicar, não responder e encaminhar a mensagem para análise do suporte, que verifica o remetente e avisa a empresa se for golpe.", certa: true },
      { texto: "Pedir para ela clicar no link e confirmar a senha rápido, para a conta não ser desativada.", certa: false },
      { texto: "Pedir a senha dela para você mesmo confirmar no link em nome dela.", certa: false },
      { texto: "Mandar ela só apagar o e-mail e não comentar com ninguém, para não gerar pânico.", certa: false }
    ],
    explicacao: "Isso tem todas as marcas de phishing: urgência, ameaça de desativação e link para senha. Suporte de verdade nunca pede senha por e-mail. O certo é não clicar, reportar e verificar se outras pessoas receberam a mesma mensagem.",
    acerto: "Mensagem analisada e confirmada como golpe. A empresa inteira foi avisada e ninguém clicou."
  },
  {
    numero: 1050, nome: "Diego", setor: "Operações", prioridade: 1,
    resumo: "Computador muito lento para ligar",
    mensagem: "Meu computador demora uns dez minutos para ficar utilizável de manhã. Depois que abre tudo, até funciona. Não instalei nada novo que eu lembre. Dá para deixar ele mais rápido?",
    opcoes: [
      { texto: "Verificar os programas que iniciam com o sistema, o espaço livre em disco e o estado do armazenamento.", certa: true },
      { texto: "Formatar direto, sem diagnosticar, porque lentidão só se resolve assim.", certa: false },
      { texto: "Trocar o computador por um novo sem testar o atual.", certa: false },
      { texto: "Desativar o antivírus para sempre, que é ele que deixa tudo lento.", certa: false }
    ],
    explicacao: "Lentidão concentrada na inicialização aponta para programas que sobem com o sistema, disco cheio ou armazenamento no fim da vida. Diagnosticar antes de formatar evita perder dados e tempo — e desativar o antivírus troca lentidão por risco.",
    acerto: "Inicialização limpa e disco liberado. O computador ficou pronto em menos de um minuto."
  },
  {
    numero: 1051, nome: "Beatriz", setor: "Comercial", prioridade: 2,
    resumo: "Sem acesso à pasta compartilhada do setor",
    mensagem: "Entrei na empresa na semana passada e ainda não consigo abrir a pasta compartilhada do Comercial. Aparece acesso negado. O resto do pessoal abre normalmente e eu preciso dos modelos de proposta que estão lá.",
    opcoes: [
      { texto: "Verificar se a conta dela está no grupo do setor com permissão na pasta e ajustar pelo procedimento de acesso.", certa: true },
      { texto: "Passar o login de um colega para ela usar enquanto o acesso não sai.", certa: false },
      { texto: "Liberar a pasta para qualquer pessoa da empresa, assim ninguém mais fica sem acesso.", certa: false },
      { texto: "Copiar a pasta inteira para um pen drive e entregar para ela.", certa: false }
    ],
    explicacao: "Funcionária nova sem acesso a pasta do setor é, quase sempre, conta fora do grupo de permissão. Ajustar o grupo mantém o controle de quem acessa o quê — compartilhar login ou abrir a pasta para todos resolve hoje e cria problema de segurança amanhã.",
    acerto: "Conta incluída no grupo do Comercial. Beatriz acessou os modelos com o próprio login."
  },
  {
    numero: 1052, nome: "Paulo", setor: "Home office", prioridade: 2,
    resumo: "VPN não conecta de casa",
    mensagem: "Estou trabalhando de casa e a VPN não conecta, dá erro de tempo esgotado. Minha internet está funcionando, consigo navegar e assistir vídeo. Ontem conectou normalmente do mesmo lugar.",
    opcoes: [
      { texto: "Confirmar se a internet local está estável, testar a conexão e verificar credenciais e autenticação em duas etapas antes de escalar.", certa: true },
      { texto: "Pedir para ele desativar o firewall de casa e o antivírus para a VPN passar.", certa: false },
      { texto: "Trocar a senha dele sem avisar e mandar a nova por mensagem comum.", certa: false },
      { texto: "Dizer que VPN de casa não é responsabilidade do suporte e encerrar o chamado.", certa: false }
    ],
    explicacao: "Erro de tempo esgotado com internet local funcionando pede checagem em camadas: estabilidade da conexão, credenciais e segundo fator. Desativar proteções para conectar expõe a rede da empresa justamente pelo caminho que deveria ser seguro.",
    acerto: "Era a autenticação em duas etapas expirada. Reconectado e trabalhando de casa normalmente."
  },
  {
    numero: 1053, nome: "Larissa", setor: "Atendimento", prioridade: 2,
    resumo: "Telefone do ramal ficou mudo",
    mensagem: "Meu ramal ficou mudo no meio da manhã, não dá tom de linha e quem liga para mim cai direto na caixa postal. Os ramais do lado estão funcionando. Atendo cliente o dia inteiro nesse número.",
    opcoes: [
      { texto: "Conferir o cabo de rede do telefone IP e a porta do switch, que alimenta o aparelho e a conexão ao mesmo tempo.", certa: true },
      { texto: "Trocar o número do ramal dela e avisar os clientes do número novo.", certa: false },
      { texto: "Reiniciar a central telefônica da empresa inteira no horário de atendimento.", certa: false },
      { texto: "Pedir para ela atender só pelo celular pessoal até o ramal voltar sozinho.", certa: false }
    ],
    explicacao: "Telefone IP mudo com os vizinhos funcionando aponta para o ponto dela: cabo de rede ou porta do switch, que também fornece energia ao aparelho (PoE). Conferir o ponto é rápido e não derruba o atendimento da empresa inteira.",
    acerto: "Cabo do telefone estava danificado. Trocado o cabo, o ramal voltou a dar tom de linha."
  }
];

var NOMES_PRIORIDADE = { 4: "Crítica", 3: "Alta", 2: "Média", 1: "Baixa" };
var CLASSES_PRIORIDADE = { 4: "critica", 3: "alta", 2: "media", 1: "baixa" };
var MINUTOS_POR_ATENDIMENTO = 20;
var INICIO_MINUTOS = 8 * 60;

// Estado do plantão em andamento (null antes de começar).
var estado = null;
var somLigado = true;
var audioCtx = null;

function embaralhar(lista) {
  var copia = lista.slice();
  for (var i = copia.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = copia[i]; copia[i] = copia[j]; copia[j] = t;
  }
  return copia;
}

function irParaTopo() {
  // Rolagem imediata: no celular, a animada deixa o alvo se movendo sob o dedo.
  window.scrollTo({ top: 0, behavior: "auto" });
}

function formatarEspera(minutos) {
  if (minutos <= 0) return "aberto agora";
  if (minutos < 60) return "esperando há " + minutos + " min";
  var h = Math.floor(minutos / 60);
  var m = minutos % 60;
  return "esperando há " + h + " h" + (m ? " " + m + " min" : "");
}

function formatarHora(minutos) {
  var h = Math.floor(minutos / 60) % 24;
  var m = minutos % 60;
  return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
}

function tocar(notas) {
  if (!somLigado) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    var t = audioCtx.currentTime;
    notas.forEach(function (freq, i) {
      var osc = audioCtx.createOscillator();
      var ganho = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      ganho.gain.setValueAtTime(0.0001, t + i * 0.12);
      ganho.gain.exponentialRampToValueAtTime(0.12, t + i * 0.12 + 0.02);
      ganho.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 0.22);
      osc.connect(ganho).connect(audioCtx.destination);
      osc.start(t + i * 0.12);
      osc.stop(t + i * 0.12 + 0.25);
    });
  } catch (e) { /* som é opcional */ }
}

// Monta um plantão novo: fila e opções embaralhadas, placar zerado.
function novoPlantao() {
  estado = {
    minutos: INICIO_MINUTOS,
    pontos: 0,
    atendidos: 0,
    acertos: 0,
    avaliacoes: [],
    fila: embaralhar(CHAMADOS).map(function (c) {
      return {
        chamado: c,
        opcoes: embaralhar(c.opcoes),
        resolvido: false,
        acertou: null,
        escolha: null,
        esperaAoAtender: 0,
        furouFila: false
      };
    }),
    atual: null
  };
}

function satisfacaoMedia() {
  if (!estado.avaliacoes.length) return null;
  var soma = estado.avaliacoes.reduce(function (a, b) { return a + b; }, 0);
  return soma / estado.avaliacoes.length;
}

function atualizarPlacar() {
  document.getElementById("p-resolvidos").textContent = estado.atendidos + "/" + estado.fila.length;
  document.getElementById("p-pontos").textContent = estado.pontos.toLocaleString("pt-BR");
  var media = satisfacaoMedia();
  document.getElementById("p-satisfacao").textContent = media === null ? "—" : media.toFixed(1).replace(".", ",") + " ★";
  document.getElementById("p-hora").textContent = formatarHora(estado.minutos);
  document.getElementById("relogio").innerHTML = "plantão em andamento · <strong>" + formatarHora(estado.minutos) + "</strong>";
}

// Mostra a fila com os pendentes primeiro.
function mostrarFila() {
  estado.atual = null;
  document.getElementById("area-chamado").classList.add("oculto");
  document.getElementById("area-fila").classList.remove("oculto");
  atualizarPlacar();

  var restantes = estado.fila.filter(function (i) { return !i.resolvido; }).length;
  document.getElementById("nota-fila").textContent = restantes === 1
    ? "Resta um chamado na fila. É o último do plantão."
    : "Restam " + restantes + " chamados. Escolha o próximo pelo impacto: quantas pessoas estão paradas por causa de cada um?";

  var filaEl = document.getElementById("fila");
  filaEl.innerHTML = "";
  // Pendentes primeiro: no celular, ninguem rola por cima dos resolvidos para achar o proximo.
  var ordenada = estado.fila.filter(function (i) { return !i.resolvido; })
    .concat(estado.fila.filter(function (i) { return i.resolvido; }));
  ordenada.forEach(function (item) {
    var c = item.chamado;
    var espera = estado.minutos - INICIO_MINUTOS;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chamado" + (item.resolvido ? " resolvido" : "");
    btn.disabled = item.resolvido;
    var selo = item.resolvido
      ? '<span class="selo ' + (item.acertou ? "ok" : "erro") + '">' + (item.acertou ? "Resolvido" : "Resolvido com erro") + "</span>"
      : '<span class="espera' + (espera >= 60 && c.prioridade >= 3 ? " urgente" : "") + '">' + formatarEspera(espera) + "</span>";
    btn.innerHTML =
      '<span class="linha1"><span class="numero">Chamado #' + c.numero + "</span>" + selo + "</span>" +
      '<span class="resumo">' + c.resumo + "</span>" +
      '<span class="quem">' + c.nome + " · " + c.setor + "</span>";
    btn.addEventListener("click", function () { abrirChamado(item); });
    filaEl.appendChild(btn);
  });
  irParaTopo();
  document.getElementById("titulo-fila").focus({ preventScroll: true });
}

// Abre um chamado com a mensagem de quem pediu ajuda e as quatro opções.
function abrirChamado(item) {
  estado.atual = item;
  var c = item.chamado;
  item.esperaAoAtender = estado.minutos - INICIO_MINUTOS;
  // Furou a fila se havia chamado mais urgente esperando.
  item.furouFila = estado.fila.some(function (outro) {
    return !outro.resolvido && outro !== item && outro.chamado.prioridade > c.prioridade && outro.chamado.prioridade >= 3;
  });

  document.getElementById("area-fila").classList.add("oculto");
  var area = document.getElementById("area-chamado");
  area.classList.remove("oculto");

  var letras = ["A", "B", "C", "D"];
  var opcoesHtml = item.opcoes.map(function (op, i) {
    return '<button type="button" class="opcao" data-i="' + i + '"><span class="letra">' + letras[i] + '</span><span>' + op.texto + "</span></button>";
  }).join("");

  area.innerHTML =
    '<article class="cartao">' +
      '<div class="cabeca"><span class="numero">Chamado #' + c.numero + " · aberto às 08:00</span>" +
      '<span class="selo ' + CLASSES_PRIORIDADE[c.prioridade] + '">Prioridade ' + NOMES_PRIORIDADE[c.prioridade].toLowerCase() + "</span></div>" +
      '<h2 id="titulo-chamado" tabindex="-1">' + c.resumo + "</h2>" +
      '<p class="quem">' + c.nome + " · " + c.setor + " · " + formatarEspera(item.esperaAoAtender) + "</p>" +
      '<blockquote class="mensagem">' + c.mensagem +
      '<span class="assinatura">— ' + c.nome + ", " + c.setor + "</span></blockquote>" +
      '<p class="pergunta">Qual é o seu primeiro passo?</p>' +
      '<div class="opcoes">' + opcoesHtml + "</div>" +
      '<div class="voltar-fila" id="voltar-fila"><button type="button" class="btn secundario" id="btn-voltar">Voltar para a fila sem atender</button></div>' +
      '<div id="retorno"></div>' +
    "</article>";

  area.querySelectorAll(".opcao").forEach(function (btn) {
    btn.addEventListener("click", function () {
      responder(item, item.opcoes[Number(btn.getAttribute("data-i"))], btn);
    });
  });
  document.getElementById("btn-voltar").addEventListener("click", mostrarFila);
  irParaTopo();
  document.getElementById("titulo-chamado").focus({ preventScroll: true });
}

// Registra a resposta, calcula pontos e satisfação e mostra o retorno.
function responder(item, opcao, btnClicado) {
  if (item.resolvido) return;
  var c = item.chamado;
  item.resolvido = true;
  item.acertou = !!opcao.certa;
  item.escolha = opcao.texto;
  estado.atendidos += 1;

  var voltar = document.getElementById("voltar-fila");
  if (voltar) voltar.classList.add("oculto");
  var botoes = document.querySelectorAll("#area-chamado .opcao");
  botoes.forEach(function (btn, i) {
    btn.disabled = true;
    if (item.opcoes[i].certa) btn.classList.add("certa");
    else if (btn === btnClicado) btn.classList.add("errada");
    else btn.classList.add("apagada");
  });

  // Pontuação e satisfação
  var pontos = 0;
  var bonus = [];
  var avaliacao;
  if (item.acertou) {
    estado.acertos += 1;
    pontos += 100;
    avaliacao = 5;
    if (!item.furouFila) { pontos += 20; bonus.push("triagem certa"); }
    if (c.prioridade >= 3 && item.esperaAoAtender <= 40) { pontos += 20; bonus.push("urgente atendido sem demora"); }
  } else {
    avaliacao = 2;
  }
  if (item.furouFila) avaliacao = Math.max(1, avaliacao - 1);
  if (c.prioridade === 4 && item.esperaAoAtender > 60) avaliacao = Math.max(1, avaliacao - 1);
  estado.pontos += pontos;
  estado.avaliacoes.push(avaliacao);
  estado.minutos += MINUTOS_POR_ATENDIMENTO;
  atualizarPlacar();
  tocar(item.acertou ? [660, 880] : [300, 220]);

  var titulo = item.acertou ? "Chamado resolvido do jeito certo." : "Esse caminho criaria um problema maior.";
  var corpo = item.acertou ? c.acerto + " " + c.explicacao : c.explicacao;
  var notas = [];
  notas.push("Avaliação do atendimento: " + avaliacao + " de 5 estrelas.");
  if (pontos > 0) notas.push("+" + pontos + " pontos" + (bonus.length ? " (inclui bônus de " + bonus.join(" e de ") + ")" : "") + ".");
  if (item.furouFila) notas.push("Havia um chamado mais urgente esperando na fila enquanto este era atendido.");
  if (c.prioridade === 4 && item.esperaAoAtender > 60) notas.push("Chamado crítico esperou mais de uma hora: a satisfação caiu.");

  var restantes = estado.fila.filter(function (i) { return !i.resolvido; }).length;
  var retorno = document.getElementById("retorno");
  retorno.innerHTML =
    '<div class="retorno ' + (item.acertou ? "bom" : "ruim") + '">' +
      '<h3 id="titulo-retorno" tabindex="-1">' + titulo + "</h3>" +
      "<p>" + corpo + "</p>" +
      '<p class="pontos-linha">' + notas.join(" ") + "</p>" +
    "</div>" +
    '<div class="rodape-cartao"><button type="button" class="btn" id="btn-proximo">' +
      (restantes === 0 ? "Fechar o plantão e ver o relatório" : "Voltar para a fila (" + restantes + " restante" + (restantes > 1 ? "s" : "") + ")") +
    "</button></div>";

  document.getElementById("btn-proximo").addEventListener("click", function () {
    if (restantes === 0) mostrarRelatorio();
    else mostrarFila();
  });
  document.getElementById("titulo-retorno").focus({ preventScroll: true });
  retorno.querySelector(".retorno").scrollIntoView({ behavior: "auto", block: "start" });
}

// Fecha o plantão: nota, estrelas, placar e revisão de cada chamado.
function mostrarRelatorio() {
  document.getElementById("tela-jogo").classList.add("oculto");
  document.getElementById("tela-fim").classList.remove("oculto");
  document.getElementById("relogio").innerHTML = "plantão encerrado às <strong>" + formatarHora(estado.minutos) + "</strong>";

  var media = satisfacaoMedia();
  var total = estado.fila.length;
  var titulo, texto;
  if (estado.acertos === total) {
    titulo = "Plantão exemplar.";
    texto = "Todos os chamados resolvidos com o procedimento certo. É esse o padrão que faz o usuário confiar no suporte: diagnosticar antes de agir e nunca criar um problema maior que o original.";
  } else if (estado.acertos >= total - 3) {
    titulo = "Plantão sólido.";
    texto = "A maioria dos chamados foi resolvida de primeira. Os pontos de atenção estão na revisão abaixo — são exatamente os atalhos que parecem rápidos e custam caro depois.";
  } else if (estado.acertos >= Math.ceil(total / 2)) {
    titulo = "Plantão com retrabalho.";
    texto = "Parte da fila foi resolvida do jeito certo, mas vários chamados voltariam no dia seguinte. Suporte bom não é o que responde rápido: é o que resolve sem criar o próximo chamado.";
  } else {
    titulo = "Plantão difícil.";
    texto = "Muitos chamados foram pelo caminho errado — formatar sem diagnosticar, pedir senha, liberar acesso para todo mundo. A revisão abaixo mostra o procedimento certo de cada um. Vale outro plantão.";
  }
  document.getElementById("fim-titulo").textContent = titulo;
  document.getElementById("fim-texto").textContent = texto;

  var cheias = Math.round(media);
  var estrelas = "";
  for (var i = 1; i <= 5; i++) estrelas += i <= cheias ? "★" : '<span class="vazia">★</span>';
  var elEstrelas = document.getElementById("fim-estrelas");
  elEstrelas.innerHTML = estrelas;
  elEstrelas.setAttribute("aria-label", "Satisfação média de " + media.toFixed(1).replace(".", ",") + " de 5 estrelas");

  document.getElementById("f-acertos").textContent = estado.acertos + "/" + total;
  document.getElementById("f-pontos").textContent = estado.pontos.toLocaleString("pt-BR");
  document.getElementById("f-satisfacao").textContent = media.toFixed(1).replace(".", ",") + " ★";
  document.getElementById("f-hora").textContent = formatarHora(estado.minutos);

  var erros = estado.fila.filter(function (i) { return !i.acertou; });
  document.getElementById("revisao-nota").textContent = erros.length === 0
    ? "Nenhum erro neste plantão. A lista abaixo registra como cada chamado foi fechado."
    : "Estes são os chamados que merecem uma segunda leitura: o que foi escolhido e qual era o procedimento certo.";

  var revisao = document.getElementById("revisao");
  revisao.innerHTML = "";
  estado.fila.slice().sort(function (a, b) { return a.chamado.numero - b.chamado.numero; }).forEach(function (item) {
    var c = item.chamado;
    var certa = c.opcoes.filter(function (o) { return o.certa; })[0];
    var div = document.createElement("div");
    div.className = "revisao-item";
    div.innerHTML =
      '<p class="titulo"><span class="selo ' + (item.acertou ? "ok" : "erro") + '">' + (item.acertou ? "Certo" : "Erro") + "</span> " +
      "#" + c.numero + " · " + c.resumo + "</p>" +
      (item.acertou
        ? '<p class="detalhe">' + c.acerto + "</p>"
        : '<p class="detalhe">Você escolheu: ' + item.escolha + "</p>" +
          '<p class="detalhe">Procedimento certo: ' + certa.texto + "</p>" +
          '<p class="detalhe">' + c.explicacao + "</p>");
    revisao.appendChild(div);
  });
  tocar([523, 659, 784]);
  irParaTopo();
  document.getElementById("fim-titulo").focus({ preventScroll: true });
}

// Começa (ou recomeça) o plantão a partir da tela inicial ou do relatório.
function comecar() {
  novoPlantao();
  document.getElementById("tela-inicio").classList.add("oculto");
  document.getElementById("tela-fim").classList.add("oculto");
  document.getElementById("tela-jogo").classList.remove("oculto");
  mostrarFila();
}

document.getElementById("btn-comecar").addEventListener("click", comecar);
document.getElementById("btn-de-novo").addEventListener("click", comecar);
document.querySelectorAll(".btn-som").forEach(function (btn) {
  btn.addEventListener("click", function () {
    somLigado = !somLigado;
    document.querySelectorAll(".btn-som").forEach(function (b) {
      b.textContent = "Som: " + (somLigado ? "ligado" : "desligado");
      b.setAttribute("aria-pressed", String(somLigado));
    });
    if (somLigado) tocar([660]);
  });
});

var reinicioPendente = null;
document.getElementById("btn-reiniciar").addEventListener("click", function () {
  var btn = this;
  if (reinicioPendente) {
    clearTimeout(reinicioPendente);
    reinicioPendente = null;
    btn.textContent = "Reiniciar plantão";
    comecar();
    return;
  }
  btn.textContent = "Toque de novo para reiniciar";
  reinicioPendente = setTimeout(function () {
    reinicioPendente = null;
    btn.textContent = "Reiniciar plantão";
  }, 3500);
});
