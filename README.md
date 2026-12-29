# 🎧 Você é o suporte

**Doze chamados, um plantão. Você é o suporte.**

Simulação interativa de um plantão de suporte técnico corporativo: uma fila de chamados chega de uma vez, cada um com uma pessoa esperando do outro lado, e nem todo problema é o que parece no primeiro relato. Quem joga precisa decidir sob pressão — organizar a fila, priorizar pelo impacto, diagnosticar antes de agir e escolher o primeiro passo de cada atendimento — até fechar o plantão com um relatório do próprio desempenho.

![Você é o suporte — simulação interativa de plantão](assets/previa.svg)

---

## 01. Visão geral

| Informações | Detalhes |
| --- | --- |
| Projeto | Você é o suporte |
| Categoria | Simulação interativa |
| Segmento | Suporte técnico e Redes de Computadores |
| Finalidade | Praticar triagem, diagnóstico e atendimento ao usuário |
| Formato | Aplicação web |
| Desenvolvedora | Isabelly Santos |
| Status | Em preparação para publicação |

## 02. O problema

Quem trabalha com suporte técnico sabe que o chamado raramente chega sozinho — e raramente chega descrito do jeito que o problema realmente é.

No suporte corporativo, o atendimento exige decidir rápido e com critério: qual chamado atender primeiro, o que verificar antes de mexer em qualquer configuração, quando escalar um incidente e como responder sem criar um problema maior que o original. Um atalho que parece economizar tempo, como formatar um computador sem diagnosticar ou liberar um acesso sem critério, costuma voltar no dia seguinte em forma de retrabalho — ou de risco para a empresa.

Ao mesmo tempo, é difícil treinar esse julgamento fora do trabalho real. Os conceitos de suporte aparecem separados nos estudos, mas no plantão eles chegam misturados: prioridade, diagnóstico, comunicação com o usuário e segurança, tudo na mesma fila.

## 03. Objetivo do projeto

Criar uma simulação curta e completa de um plantão de suporte corporativo, em que cada decisão tem consequência visível: a ordem escolhida afeta a satisfação de quem espera, a priorização protege os serviços mais críticos e o primeiro passo escolhido define se o chamado fecha de primeira ou vira retrabalho.

O projeto busca:

* Praticar a triagem e a priorização de uma fila de chamados pelo impacto e pela urgência, não pela ordem de chegada.
* Treinar o diagnóstico antes da ação: ler o relato, separar sintoma de causa e começar pela verificação certa.
* Reforçar boas práticas de atendimento e de segurança da informação no contato com o usuário.
* Mostrar, no relatório final, onde o raciocínio acertou e onde um atalho custaria caro.

## 04. Como funciona

### 1. A fila abre às 08:00

Doze chamados chegam ao mesmo tempo, cada um com número, resumo, nome e setor de quem pediu ajuda e o tempo de espera. A fila vem embaralhada a cada plantão, então a ordem de atendimento é sempre uma decisão de quem joga.

### 2. Triagem pelo impacto

Antes de abrir um chamado, é preciso pensar em quantas pessoas estão paradas por causa dele e qual serviço está comprometido. Atender um problema simples enquanto um chamado crítico espera custa satisfação e confiança — e a simulação registra isso, como aconteceria em uma operação de suporte de verdade.

### 3. O primeiro passo de cada chamado

Ao abrir um chamado, aparece a mensagem de quem pediu ajuda, do jeito que ela chegaria no suporte, com quatro caminhos possíveis de atendimento. Só um é o procedimento certo para começar. Os cenários passam por conectividade, contas e acessos, impressão, e-mail, periféricos, telefonia e segurança da informação — o repertório típico do primeiro nível de suporte em uma empresa.

### 4. Retorno imediato

Depois da escolha, a simulação mostra o desfecho do chamado e explica o raciocínio por trás do procedimento certo. O placar acompanha o plantão em tempo real: chamados resolvidos, pontos, satisfação média e o relógio, que avança a cada atendimento.

A pontuação valoriza o atendimento bem feito: acerto vale 100 pontos, com bônus por triagem certa e por atender o chamado urgente sem demora. O máximo do plantão é 1.500 pontos.

### 5. Relatório do plantão

Ao fechar os doze chamados, o relatório apresenta a avaliação geral em estrelas, quantos foram resolvidos de primeira, a pontuação, a satisfação média, o horário de encerramento e a revisão de cada chamado — incluindo, nos erros, o que foi escolhido e qual era o procedimento certo. Dá para fazer outro plantão em seguida, com a fila embaralhada de novo.

A simulação funciona no celular e no computador, acompanha o tema claro ou escuro do aparelho e tem sons curtos de retorno que podem ser desligados.

## 05. Conceitos de suporte, diagnóstico e atendimento

| Conceito | Como aparece na simulação |
| --- | --- |
| Triagem e prioridade | A ordem da fila é decidida pelo impacto: quantas pessoas estão paradas e há quanto tempo esperam |
| Diagnóstico por camadas | Cada relato pede separar o que é problema de um equipamento, de um setor ou de um serviço inteiro antes de agir |
| Primeiro passo certo | Começar pela verificação mais simples e segura, em vez de partir direto para a medida mais drástica |
| Escalonamento | Nem todo chamado se resolve no primeiro nível: reconhecer um incidente maior e registrá-lo bem também é atendimento |
| Comunicação com o usuário | Quem espera precisa de retorno: o tempo de espera e a satisfação fazem parte do resultado |
| Segurança no atendimento | Procedimentos de conta, acesso e mensagens suspeitas seguem boas práticas, sem atalhos que exponham a empresa |
| Registro e revisão | O relatório final transforma o plantão em aprendizado, chamado por chamado |

## 06. Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura das telas: início, fila, chamado e relatório |
| CSS3 | Visual responsivo, tema claro e escuro e selos de prioridade |
| JavaScript | Fila embaralhada, regras de pontuação e satisfação, placar e relatório |
| Git | Controle de versão |
| GitHub | Organização do código |

O projeto é organizado em três arquivos — `index.html`, `style.css` e `script.js` — separando estrutura, apresentação e comportamento.

## 07. Conhecimentos aplicados

### Suporte técnico

* Triagem de chamados por prioridade e impacto.
* Diagnóstico estruturado a partir do relato do usuário.
* Procedimentos de primeiro atendimento em rede, contas, impressão, e-mail e periféricos.
* Reconhecimento de incidentes que precisam de escalonamento.

### Redes de Computadores

* Diferença entre falha local, falha de setor e falha de serviço.
* Verificações físicas e de conectividade como primeira etapa do diagnóstico.
* Conceitos de acesso remoto, telefonia IP e serviços de rede no contexto do atendimento.

### Segurança da informação

* Boas práticas no tratamento de contas, senhas e permissões de acesso.
* Identificação de mensagens suspeitas e orientação ao usuário.

### Programação

* Lógica de estados para conduzir o plantão do início ao relatório.
* Regras de pontuação e satisfação ligadas às decisões de quem joga.
* Interface responsiva pensada primeiro para o celular, com foco visível e alvos de toque confortáveis.

## 08. Minha participação

Idealizei a simulação a partir das situações que fazem parte do trabalho real de suporte técnico e construí o projeto completo: os doze cenários com seus relatos, as opções de atendimento de cada chamado, as regras de triagem, pontuação e satisfação, a interface e o relatório final.

As decisões centrais foram minhas: a fila que chega de uma vez e exige triagem, o relógio que avança a cada atendimento, a satisfação que cai quando o urgente espera e a revisão final que explica cada erro em vez de só mostrar a nota. O objetivo foi que o projeto demonstrasse julgamento de suporte — não só conhecimento técnico isolado, mas a ordem certa de pensar diante de uma fila real.

## 09. Limitações do projeto

O Você é o suporte é uma simulação educacional, com cenários fictícios criados para treino.

Cada chamado pede uma única decisão — o primeiro passo — e não reproduz todas as etapas que um atendimento real pode exigir depois dele. A simulação também não acessa sistemas, equipamentos ou contas de verdade: nenhum diagnóstico é feito sobre o aparelho de quem joga.

A pontuação e a satisfação são recursos de aprendizagem para tornar as consequências das decisões visíveis, não uma medida de desempenho profissional.

## 10. Por que isso importa

Suporte técnico é, muitas vezes, a porta de entrada de quem começa em TI — e é também onde a empresa sente, no dia a dia, a qualidade de quem atende. Este projeto mostra esse trabalho do lado de dentro: decidir diante de vários chamados ao mesmo tempo, priorizar pelo impacto, diagnosticar antes de intervir, comunicar com quem espera e fechar o chamado sem criar o próximo.

É um retrato prático da minha formação em Redes de Computadores aplicado ao atendimento: técnica com critério, e critério com responsabilidade pelo usuário.

## 11. Acesse o projeto

* Repositório: https://github.com/isabellyyvitoria/suporte

---

Projeto independente desenvolvido por Isabelly Santos, técnica em Redes de Computadores e fundadora do TIABC Vagas.

<div align="center">

<a href="https://www.linkedin.com/in/isabellysvantos/" title="LinkedIn"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" width="22" height="22"/></a>&nbsp;&nbsp;<a href="https://github.com/isabellyyvitoria" title="GitHub"><img src="https://cdn.simpleicons.org/github/8b949e" alt="GitHub" width="22" height="22"/></a>

</div>
