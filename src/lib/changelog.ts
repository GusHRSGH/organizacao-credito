/** Novidades de cada atualização, mostradas ao usuário depois que o app é atualizado. Mais nova primeiro. */
export interface ChangelogEntry { n: number; date: string; title: string; items: string[] }

export const ENTRIES: ChangelogEntry[] = [
  {
    n: 79, date: '2026-12-06', title: 'Despesas fixas nas próximas 6 faturas',
    items: [
      'Cada despesa fixa fica lançada já nas próximas 6 faturas, e a cada mês que fecha o app acrescenta a seguinte, sem repetir.',
      'Pausar ou parar de lançar tira as próximas faturas que ainda não foram pagas; a fatura aberta e o que já foi pago ficam.',
      'Editar a fixa muda também esses lançamentos futuros.',
    ],
  },
  {
    n: 78, date: '2026-12-06', title: 'Despesas fixas até a fatura aberta',
    items: ['As despesas fixas agora são lançadas até a fatura que está aberta no cartão. A cobrança do dia 1/12, com o Nubank fechando dia 30/11, entra em janeiro mesmo que a fixa conste como lançada até dezembro, sem duplicar o que já estiver na fatura.'],
  },
  {
    n: 77, date: '2026-12-06', title: 'Despesas fixas à vista',
    items: [
      'Despesas fixas ganharam lugar no menu lateral e uma faixa na tela de Faturas com quantas estão ativas e quanto somam por mês. Um toque abre a lista.',
      'A lista vem primeiro; o formulário só aparece em “Nova despesa fixa” ou “Editar”.',
      'Cada fixa mostra a próxima cobrança e em qual fatura ela cai pelo fechamento do cartão.',
    ],
  },
  {
    n: 76, date: '2026-12-06', title: 'Despesas fixas na fatura certa',
    items: ['Despesas fixas agora caem na fatura pelo fechamento do cartão: cobrança no dia 1 de dezembro, com o Nubank fechando dia 30, vai para a fatura de janeiro. As que ainda estão em aberto na fatura errada são levadas para a certa sozinhas.'],
  },
  {
    n: 75, date: '2026-12-06', title: 'Editar despesas fixas',
    items: ['Cada despesa fixa tem Editar: muda nome, valor, quem paga, categoria e dia. Se quiser, o lançamento deste mês em diante que ainda não foi pago muda junto.'],
  },
  {
    n: 74, date: '2026-12-06', title: 'Últimos lançamentos, fatura fechada e mudar de fatura',
    items: [
      'A tela Novo gasto mostra os últimos lançamentos da fatura escolhida, com quantos são e o total. Trocou o mês, a lista acompanha.',
      'Na Visão geral, a fatura mostra se está aberta, fechada ou vencida pelo fechamento e vencimento do seu cartão. Fechada, o que falta pagar e receber fica em amarelo.',
      'Editar lançamento agora tem o campo Fatura: escolha o mês e o ano para mover o lançamento para outra fatura.',
    ],
  },
  {
    n: 73, date: '2026-12-05', title: 'Taxa embutida que sempre fecha',
    items: [
      'Na taxa embutida ou arredondada, cada compra carrega a parte fixa dela da taxa. Compra paga já levou a parte dela; o que falta é só a parte das compras em aberto.',
      'Não importa a ordem nem quando as compras foram marcadas: o valor devido fica igual ao da mensagem que a pessoa recebeu.',
    ],
  },
  {
    n: 72, date: '2026-12-05', title: 'Taxa embutida compra por compra',
    items: [
      'Com a taxa embutida ou arredondada, “Ver detalhes” mostra cada compra com a parte dela da taxa, igual à cobrança.',
      'Marcar uma compra como paga paga também a parte da taxa dela; desconsiderar o pago devolve essa parte para o que falta.',
    ],
  },
  {
    n: 71, date: '2026-12-04', title: 'Atualização que não trava',
    items: [
      'Quando o GitHub recusa a consulta de versões (acontece na rede do celular, que divide o endereço com muita gente), o app procura a versão nova por outro caminho.',
      'Se mesmo assim não der, o aviso tem “Baixar pelo navegador”, que abre a página da versão mais nova.',
      'Mais › Dados e backup mostra a versão instalada.',
    ],
  },
  {
    n: 70, date: '2026-12-04', title: 'Pagou um valor entende a taxa de cada pessoa',
    items: [
      'Com taxa embutida ou arredondada, o “Pagou um valor” compara com os valores que a pessoa recebeu na cobrança, já com a parte da taxa em cada compra. Pagou algumas compras, pagou a parte da taxa delas, e nada vira crédito por engano.',
      'A taxa pode ser paga em partes: o card mostra quanto já entrou e o que falta.',
      'Taxa à vista: o que sobra das compras vai para a taxa (mesmo que não cubra ela toda) e só depois vira crédito.',
    ],
  },
  {
    n: 69, date: '2026-12-04', title: 'Crédito sem surpresa',
    items: [
      'Pagou um valor: quando a pessoa manda mais do que os lançamentos escolhidos, o que sobra paga a taxa primeiro. Antes, a parte da taxa virava crédito e a taxa continuava em aberto.',
      'Toque no “crédito” do card para ver de onde ele veio e, se estiver errado, use “Zerar crédito”, com Desfazer.',
    ],
  },
  {
    n: 68, date: '2026-12-03', title: 'Taxa paga ou desconsiderada, direto no card',
    items: [
      'Na Cobrança, o card de cada pessoa mostra a taxa em aberto com dois botões: “Taxa paga” e “Desconsiderar taxa”. O valor segue o jeito da taxa daquela pessoa: à vista ou embutida mostra a taxa, arredondada mostra a diferença até o total redondo.',
      'Desconsiderar perdoa a taxa da pessoa nesta fatura: ela não paga e ninguém cobre a parte dela, os outros continuam com o mesmo valor.',
      'Errou? Logo depois do clique aparece “Desfazer”, e o card continua mostrando “Taxa paga” ou “Taxa desconsiderada” com Desfazer para voltar atrás quando quiser.',
      'Em “Ver detalhes”, toque em um lançamento para marcar como pago, desconsiderar o pago (volta a ficar pendente) ou editar, também com Desfazer.',
    ],
  },
  {
    n: 67, date: '2026-11-27', title: '“Enviar detalhes” sempre com as compras',
    items: ['Com a taxa discreta, o “Enviar detalhes” mandava só o total. Agora ele sempre lista as compras. A opção “só o total” virou “compras + total, sem mencionar”: a pessoa vê as compras e o total, sem nenhuma palavra sobre taxa.'],
  },
  {
    n: 66, date: '2026-11-27', title: 'Etiquetas que dá para trocar',
    items: ['No lançamento rápido, toque em qualquer etiqueta (descrição, valor, data, responsável ou categoria) para trocar antes de salvar. A etiqueta ajustada ganha um ✎, e dá para voltar ao que o robô entendeu.'],
  },
  {
    n: 65, date: '2026-11-27', title: 'Limite da pessoa conta só o não pago',
    items: ['O limite de uma pessoa (Metas e limites) agora conta só o que ela ainda não pagou. O aviso ao lançar um gasto, a barra e o gráfico “Pessoas x limite” seguem a mesma conta. Limites do total e de categoria continuam contando tudo.'],
  },
  {
    n: 64, date: '2026-11-27', title: 'Taxa discreta, por pessoa',
    items: [
      'Na “Taxa de uso do cartão”, escolha para cada pessoa como a taxa aparece na cobrança: à vista (como antes), embutida no total ou arredondando o total para cima (múltiplo de R$ 5) até cobrir a taxa.',
      'Embutida ou arredondada, a mensagem pode mostrar as compras com o total já somado, diluir a taxa em cada compra ou mandar só o valor final. O Pix e o “Cobrar todos” seguem a mesma escolha.',
      'Só você vê a taxa de verdade no app; o cartão da pessoa mostra “embutida” ou “arredonda para”.',
    ],
  },
  {
    n: 63, date: '2026-11-26', title: 'Ajuste no “Já pago”',
    items: ['O “Já pago” da Cobrança não mostra mais “-R$ 0,00” quando ninguém pagou ainda.'],
  },
  {
    n: 62, date: '2026-11-26', title: 'Despesas fixas, robô mais esperto, pontualidade e limite',
    items: [
      'Despesas fixas: em Faturas > Mais formas de lançar > Despesas fixas, cadastre Netflix, academia etc. uma vez e o app lança sozinho todo mês para quem paga. O robô também sugere as assinaturas que ele viu se repetindo.',
      'O robô aprende pela marca da loja: se a Rosana sempre compra no Muffato, outra filial do Muffato já vem com ela. Ele também ignora “PG *”, “IFD*” e códigos na descrição.',
      'Quem paga em dia: na Cobrança, veja quantas faturas cada um pagou em dia, o atraso médio e o que está vencido. Conta a partir de agora, quando você marca como pago. Só você vê.',
      'Limite do cartão: informe o limite em Configurações > Lançamentos > Meu cartão e a Visão geral mostra quanto está usado, por quem, e avisa perto de estourar.',
    ],
  },
  {
    n: 61, date: '2026-11-26', title: 'Pagou tudo, crédito e vários prints',
    items: [
      '“Pagou tudo”: quando a pessoa manda o Pix do total, um toque marca como pago tudo dela no mês em todos os cartões e empréstimos, com a taxa.',
      'Crédito: se a pessoa pagar a mais em “Pagou um valor”, a sobra fica de crédito e já sai descontada no próximo Pix e na próxima mensagem.',
      'Dá para anexar vários prints de uma vez (quando a fatura não cabe numa tela). O app junta tudo e tira as compras que aparecem em dois prints.',
    ],
  },
  {
    n: 60, date: '2026-11-24', title: 'Cobrar todos pelo mês de vencimento',
    items: [
      'O “Cobrar todos” e o Pix do total somam o que vence no mesmo mês em todos os cartões (o mês da fatura aberta na Cobrança). Antes, uma fatura vazia podia esconder a fatura certa de outro cartão.',
      'Empréstimos entram com a parcela do mês e as atrasadas, e a mensagem mostra quanto ainda falta, só como informação.',
      'Ao tocar em “Cobrar todos”, escolha entre o total por carteira ou cada compra. Em “Compartilhar Pix”, quem deve em outro cartão escolhe entre o Pix só deste cartão ou de todos somados.',
    ],
  },
  {
    n: 59, date: '2026-11-24', title: 'Apagar fatura vazia',
    items: ['Fatura sem nenhum lançamento agora mostra “Vazia” com o botão “Apagar fatura”, igual à fatura quitada.'],
  },
  {
    n: 58, date: '2026-11-24', title: 'Fatura de destino e outros cartões',
    items: [
      'Ao colar ou anexar uma fatura, escolha a fatura de destino. Se o texto ou o print tiver o vencimento (“Vencimento 10 de dezembro”), o app já escolhe a fatura certa e oferece salvar esse dia como vencimento do cartão.',
      'No seletor de fatura, “+ Outro mês” cria a fatura de qualquer mês.',
      'Na Cobrança, quem também deve em outro cartão mostra “Também deve em outro cartão”. Dá para ver os outros cartões, cobrar só este, cobrar todos de uma vez ou mandar o Pix do total.',
    ],
  },
  {
    n: 57, date: '2026-11-24', title: 'Leitor de prints do banco',
    items: [
      'O botão “Anexar PDF ou foto da fatura” não fica mais preso em “Preparando o leitor de fotos” no celular. Se o leitor não carregar, aparece um aviso em vez de travar.',
      'O robô agora entende o print da fatura aberta no app do banco: junta o nome da compra, o valor e a data, mesmo com o texto cinza ou o tema escuro, e ignora o pagamento da fatura.',
      'Parcelas (ex.: 3/3 de uma compra de setembro) entram na fatura do mês certo, e não na do mês da compra.',
    ],
  },
  {
    n: 56, date: '2026-11-24', title: 'Cobrança de todas as carteiras',
    items: [
      'Com mais de uma carteira, a Cobrança ganha “Todas as carteiras”: quanto cada pessoa deve somando cartões e empréstimos, carteira por carteira, com o total geral.',
      'Dá para mandar um Pix só com o total e os detalhes de tudo numa mensagem.',
      'No Início, “Falta receber” soma todas as carteiras e mostra quanto é da carteira aberta.',
      'Entra o mês em aberto de cada carteira e o que ficou para trás. Parcelas futuras de empréstimo não entram.',
    ],
  },
  {
    n: 55, date: '2026-11-24', title: 'Empréstimos e financiamentos',
    items: [
      'Toque no nome da carteira no topo e escolha “Novo empréstimo ou financiamento”. Informe quem paga, o valor da parcela, quantas faltam e o mês da próxima: o app cria uma parcela em cada mês.',
      'Se quiser, coloque a sua % extra: com 2%, uma parcela de R$ 520,00 vira R$ 530,40 para a pessoa.',
      'Cada empréstimo tem o seu vencimento e os seus avisos. Marcar como pago, cobrar e o Pix funcionam igual à fatura do cartão.',
    ],
  },
  {
    n: 54, date: '2026-11-24', title: 'Carteiras: vários cartões',
    items: [
      'Agora dá para ter mais de um cartão (Nubank, Credifatto, Inter…). Toque no nome da carteira no topo para trocar, criar, renomear ou apagar uma vazia.',
      'Cada carteira tem as suas faturas, a sua taxa de uso e os seus limites, e o seu vencimento e fechamento (em Configurações > Lançamentos > Meu cartão). Os avisos de vencimento chegam para cada cartão.',
      'Tudo o que você já tinha está na carteira “Cartão principal”. Dá para renomear, por exemplo para Nubank.',
    ],
  },
  {
    n: 53, date: '2026-11-23', title: 'Último adicionado primeiro',
    items: [
      'A lista de lançamentos agora começa pelo último que você adicionou. Para mudar, use “Ordenar” em Buscar e filtrar (data da compra, maior valor ou responsável).',
      'Fatura quitada mostra o botão “Apagar fatura” também na Visão geral e em Faturas. Fica uma cópia em Dados e backup, e o robô continua lembrando de quem é cada compra.',
    ],
  },
  {
    n: 52, date: '2026-11-23', title: 'Menu do celular até o fim da tela',
    items: ['A gaveta do menu no celular agora vai até o fim da tela, sem a faixa estranha embaixo.'],
  },
  {
    n: 51, date: '2026-11-22', title: 'Abre na fatura em aberto',
    items: [
      'O app não abre mais numa fatura já quitada: ele vai direto para a fatura do mês que ainda tem coisa a receber, ou para a próxima.',
    ],
  },
  {
    n: 50, date: '2026-11-22', title: 'Tela de cobrança mais limpa',
    items: [
      'Os avisos agora aparecem só no Início, em uma linha; os outros ficam em “+N avisos”.',
      'Em Quem deve quanto, “Como você recebe” e a taxa ficam sempre recolhidos numa linha. A configuração da taxa vira um resumo com “Editar”, e os limites só aparecem em “Definir limites”.',
    ],
  },
  {
    n: 49, date: '2026-11-22', title: 'Minimalista ou Detalhado',
    items: [
      'Na primeira vez que abre, você escolhe como prefere ver o app: Minimalista (só o essencial) ou Detalhado (gráficos, comparações, filtros e metas). Dá para trocar a qualquer hora no botão do topo ou em Configurações.',
      'No Minimalista, as telas ficam sem textos de explicação, o menu do computador guarda Configurações e Dados em “Mais”, e a lista de lançamentos mostra só nome, quem e valor; toque para ver data, categoria, status e editar.',
    ],
  },
  {
    n: 48, date: '2026-11-22', title: 'Modo simples',
    items: [
      'O app agora abre no modo simples, com só o essencial: o total do mês, quanto falta receber e quem deve, com um botão para cobrar.',
      'Em Faturas, as outras formas de lançar ficam no menu “Mais formas de lançar”, e a busca e os filtros em “Buscar e filtrar”. Em Cobrança, cada pessoa mostra só “Compartilhar Pix” e “Marcar tudo como pago”; o resto fica em “Mais opções”.',
      'Quer tudo à vista (gráficos, comparações, metas)? Use o modo Detalhado.',
    ],
  },
  {
    n: 47, date: '2026-11-22', title: 'Mês quitado',
    items: [
      'Quando todo mundo paga as compras e a taxa, a fatura ganha o selo de quitada e o app comemora na hora, com o resumo de quanto cada um pagou e a mensagem pronta pro grupo.',
      'Faturas quitadas vão para um grupo separado na lista de faturas e para “Faturas quitadas” em Quem deve quanto, onde dá para rever o resumo.',
      'Dá para apagar uma fatura quitada: fica uma cópia em Dados e backup, e o robô continua lembrando de quem é cada compra.',
    ],
  },
  {
    n: 46, date: '2026-11-22', title: 'Limite de cada pessoa',
    items: [
      'Na taxa de uso do cartão, cada pessoa pode ter um limite de gasto na fatura. A tela mostra quanto ela ainda pode gastar e avisa quando chega perto (80%).',
      'Quem passar do limite paga uma % extra sobre tudo que gastou, somada à taxa normal. A cobrança explica a conta.',
      'Ao lançar uma compra, o app avisa se ela vai deixar a pessoa perto do limite ou acima dele.',
    ],
  },
  {
    n: 45, date: '2026-11-22', title: 'Pix em uma mensagem só',
    items: [
      'No card de cada pessoa, “Compartilhar Pix” manda só o Pix copia e cola já com o valor que ela deve, para copiar com um toque e colar no banco.',
      '“Enviar detalhes” manda as compras e o total, sem a chave, avisando que o Pix vem separado. No celular os dois abrem o compartilhar (WhatsApp e outros); no computador, copiam.',
      'Sem chave cadastrada, o botão do Pix leva direto ao cadastro em Como você recebe.',
    ],
  },
  {
    n: 44, date: '2026-11-19', title: 'Taxa de uso do cartão',
    items: [
      'Em Quem deve quanto, nova seção para a taxa de uso do cartão: você define um valor fixo (ex.: R$ 100) ou uma porcentagem, e o app divide pelo gasto de cada um. Quem gastou mais paga mais, com a % de cada um na tela. No modo porcentagem, um exemplo com os valores da fatura mostra quanto cada % dá.',
      'Você escolhe o nome, quem participa em cada fatura e pode ajustar a parte de alguém na mão (o resto se recalcula). A taxa se repete nas faturas seguintes até você mudar.',
      'A taxa entra só na cobrança e na mensagem do WhatsApp, com a conta explicada. Marcar tudo como pago inclui a taxa; em Pagou um valor, as compras são quitadas primeiro.',
    ],
  },
  {
    n: 43, date: '2026-11-18', title: 'Planilha sem data e colar mais simples',
    items: [
      'Planilha sem coluna de data, como um orçamento do mês: o robô agora oferece "Não tem data" e pergunta de que mês são os valores.',
      'Em Colar, o responsável padrão é opcional: o que ficar sem dono entra como "Sem responsável" e você define depois. E o botão Importar funciona direto, sem precisar Conferir antes.',
    ],
  },
  {
    n: 42, date: '2026-11-15', title: 'Perguntas uma por vez na importação',
    items: [
      'Ao importar a fatura do banco ou uma planilha, o robô agora pergunta uma coisa por vez: estorno, parcelas que ainda vão vir, de quem é cada compra e a categoria quando ele não tem certeza.',
      'Cada compra é uma pergunta: quatro iFoods são quatro perguntas, porque cada um pode ser de uma pessoa. O palpite do histórico aparece em destaque, mas só vale quando você toca.',
      'Dá para voltar, pular e abrir "Ver todos" para resolver as que faltam de uma vez. No fim, um resumo mostra o total e quanto fica para cada pessoa antes de importar.',
      'Na planilha fora do padrão, o robô só pergunta pelas colunas em que ficou em dúvida.',
    ],
  },
  {
    n: 41, date: '2026-11-15', title: 'PDF do extrato da conta',
    items: [
      'O PDF do extrato da conta do Nubank agora importa os gastos de verdade: o que saiu da conta vira lançamento, Pix e boletos incluídos. Antes o app lia o contrário e só pegava o que tinha entrado.',
      'Dinheiro que entrou, aplicação e resgate de investimento ficam de fora, e o nome do Pix mostra só para quem foi.',
    ],
  },
  {
    n: 40, date: '2026-11-15', title: 'Extrato da conta do Nubank',
    items: [
      'O robô agora lê o extrato da conta do Nubank mesmo quando os acentos vêm quebrados no arquivo: a coluna Descrição vira o nome da compra, e não mais o código do Identificador.',
      'Aplicação e resgate de investimento e pagamento da fatura deixam de contar como gasto.',
    ],
  },
  {
    n: 39, date: '2026-11-13', title: 'Pagou um valor',
    items: [
      'Na cobrança, o novo botão "Pagou um valor" resolve quando a pessoa paga menos do que deve: você digita o que ela mandou e o robô procura o que sobrou (ex.: devia 1689, pagou 1600, sobram 89) e deixa essas compras pendentes.',
      'Se a conta não fecha certinho, o robô mostra a diferença e só marca como pago depois que você confirmar. Ele oferece até 3 opções e evita rachar uma compra parcelada no meio.',
    ],
  },
  {
    n: 38, date: '2026-11-11', title: 'Notificações do cartão',
    items: [
      'Novas notificações no Android, em Configurações, Avisos: fatura perto de vencer (no dia, 1 ou 3 dias antes), dia em que a fatura fecha e lembrete de cobrar quem ainda não pagou.',
      'Você escolhe o horário de cada uma, e tocar na notificação abre a tela certa.',
    ],
  },
  {
    n: 37, date: '2026-11-11', title: 'Você confirma os responsáveis sugeridos',
    items: [
      'Na importação da fatura, o responsável que o robô atribuiu pelo histórico também aparece como pergunta, já com o palpite: um toque confirma, ou você corrige para outra pessoa.',
      'Com várias sugestões, o botão “Confirmar as N sugestões” aceita todas de uma vez.',
    ],
  },
  {
    n: 36, date: '2026-11-11', title: 'O robô pergunta quando não tem certeza',
    items: [
      'Na importação da fatura, se o robô não achar a categoria de uma compra (ou o banco usar um nome que você não tem), ele mostra a sugestão e as suas categorias: você confirma com um toque ou corrige.',
      'Se o nome do arquivo não diz o mês, ele pergunta se a fatura é do mês que as datas indicam, e você confirma ou troca.',
    ],
  },
  {
    n: 35, date: '2026-11-11', title: 'Boletos parcelados do mesmo banco',
    items: [
      'Na importação da fatura, dois boletos ou Pix parcelados com o mesmo nome e valores diferentes agora viram duas perguntas, para cada um ter o seu responsável.',
    ],
  },
  {
    n: 33, date: '2026-11-11', title: 'Open Finance pessoal (Meu Pluggy)',
    items: [
      'Em Configurações, Avançado, ligue o Meu Pluggy com as suas credenciais e o app busca as compras do cartão direto no banco, sem exportar arquivo.',
      'Em Importar fatura do banco, o botão “Buscar no banco” mostra as faturas encontradas e passa tudo pelo mesmo robô: categorias, parcelas, estornos e a pergunta de quem é cada compra.',
      'As credenciais ficam só neste aparelho e não entram em nenhum backup. É um modo para as suas próprias contas.',
    ],
  },
  {
    n: 32, date: '2026-11-11', title: 'Lançar sem digitar',
    items: [
      'Cole a notificação de compra do banco no lançamento rápido (ou toque no ícone de prancheta): o app lê o valor, a loja, as parcelas e a data, e sugere o responsável pelo seu histórico.',
      'No celular, toque no microfone e fale o gasto, por exemplo “mercado 50 reais com a Ana ontem”.',
      'Alerta de meta antes de salvar: se a compra faz alguém chegar perto do limite ou passar dele, o app avisa na hora.',
      'Lembrete diário no Android: uma notificação no horário que você escolher em Configurações, Avisos. Se você já lançou algo no dia, ela não aparece.',
    ],
  },
  {
    n: 31, date: '2026-11-11', title: 'Nova cor: azul elétrico',
    items: [
      'A marca agora usa um azul elétrico sobre grafite, mais vivo e confortável de ler do que o verde-lima anterior.',
      'O ícone do app (celular e computador) e a tela de abertura usam as novas cores.',
    ],
  },
  {
    n: 30, date: '2026-11-11', title: 'Nova paleta e novo ícone',
    items: [
      'A marca trocou o lima forte por um verde-menta suave sobre grafite, bem mais confortável para ler textos e botões.',
      'O ícone do app (celular e computador) e a tela de abertura usam as novas cores.',
    ],
  },
  {
    n: 29, date: '2026-11-11', title: 'Tutorial com texto legível',
    items: [
      'A mensagem do tutorial aparecia escurecida, coberta pela sombra do destaque. Agora o cartão fica por cima e o texto aparece com toda a nitidez.',
    ],
  },
  {
    n: 28, date: '2026-11-11', title: 'Tutorial certo em qualquer tamanho de texto',
    items: [
      'O destaque do tutorial saía deslocado e com tamanho errado quando o Tamanho do texto não estava em “Normal”. Agora ele acompanha o elemento em qualquer tamanho, no celular e no computador.',
    ],
  },
  {
    n: 27, date: '2026-11-11', title: 'Robô do Nubank: parcelas que faltam e quanto cada um deve',
    items: [
      'Ao importar uma compra parcelada (“Parcela 1/3”, Pix ou boleto no crédito), o robô já lança as parcelas que faltam nas próximas faturas, com o mesmo valor, responsável e categoria. A previsão e o total dos meses seguintes ficam certos desde o primeiro dia. Dá para desmarcar na tela da importação.',
      'Ele reconhece a parcela anterior da mesma compra (mesmo nome, valor e total) e já atribui ao mesmo responsável, mesmo que outra compra do mesmo lugar seja de outra pessoa.',
      'O resumo antes de importar mostra quanto cada pessoa deve, para você conferir a divisão antes de confirmar.',
    ],
  },
  {
    n: 26, date: '2026-11-10', title: 'O robô da fatura agora pergunta o responsável',
    items: [
      'Ao importar o CSV do Nubank, o robô entende o formato real do arquivo: valores com vírgula, pagamentos da fatura, parcelas (“Parcela 2/5” e “2/5” no fim), Pix e boleto no crédito e o IOF de compra internacional, que segue a compra que o gerou.',
      'Ele só deixa pendente o responsável. Para cada grupo de compras parecidas, ele pergunta uma vez e já propõe quem costuma ser pelo seu histórico (nome parecido, mesmo valor ou a categoria), dizendo o motivo. Você responde com um toque ou escolhe outra pessoa.',
      'Quando uma compra tem um crédito de mesmo valor na fatura, ele pergunta se foi estorno antes de importar. Ninguém é atribuído sozinho: o que ele não souber fica em branco para você. Se quase tudo for da mesma pessoa, um atalho atribui as perguntas abertas de uma vez.',
      'Tutorial no celular: o destaque agora acompanha o elemento sem “correr atrás” da tela e mostra o cartão inteiro, não só o topo.',
    ],
  },
  {
    n: 25, date: '2026-11-10', title: 'Agora somos o Chacun',
    items: [
      'O app mudou de nome de novo: Chacun, de “chacun sa part”, cada um a sua parte. O lema agora é “Cada um na sua parte.”.',
      'O símbolo (o C com o cartão), o visual e tudo o que você já tinha continuam iguais. Só o nome mudou, no app, no Android e no Windows.',
      'Os backups antigos continuam abrindo normalmente e os novos arquivos exportados passam a se chamar chacun-backup.',
    ],
  },
  {
    n: 24, date: '2026-11-10', title: 'Novo símbolo da Cadence',
    items: [
      'O símbolo agora é um C grosso com um cartão em verde-lima encaixado na abertura. Mudou no menu, na tela de abertura, no bloqueio e nos ícones do Android e do Windows.',
    ],
  },
  {
    n: 23, date: '2026-11-10', title: 'Agora somos a Cadence',
    items: [
      'O app mudou de nome e de cara: Cadence, com o lema “Seu cartão, no ritmo certo”. Novo símbolo (um C de arcos concêntricos), novo ícone no Android e no Windows, nova tela de abertura.',
      'Visual novo, em preto e branco com um único acento verde-lima, e fonte nova (Inter). Ele vira o tema padrão; os outros temas continuam em Configurações > Aparência.',
      'Seus dados, backups, metas e configurações continuam todos no lugar. Só mudou o visual e o nome.',
    ],
  },
  {
    n: 22, date: '2026-11-10', title: 'Conciliação com a fatura do banco',
    items: [
      'Ao importar a fatura do banco para um mês que você já lançou, o app compara as duas: o que bate (mesmo valor e nome ou data parecidos) não entra de novo, o que só o banco cobrou entra, e o que só você lançou aparece como “o banco não cobrou”.',
      'Você vê a diferença de total entre o banco e o app, e as compras que entraram ficam com a etiqueta “Conferir” na fatura até você tocar em “Está tudo certo”.',
    ],
  },
  {
    n: 21, date: '2026-11-10', title: 'Mês e ano da fatura sempre à vista',
    items: [
      'No lançamento rápido, agora há sempre a escolha de mês e ano da fatura (obrigatória, já vem preenchida com a sugerida). Dá para lançar em qualquer mês e ano antes de salvar.',
      'Enquanto você não mexer, vale a fatura sugerida pelo fechamento do cartão ou a fatura aberta; “Voltar à sugerida” desfaz a sua escolha.',
    ],
  },
  {
    n: 20, date: '2026-11-10', title: 'Gráfico de limite mais claro',
    items: [
      'No gráfico de limites, o rótulo “limite R$ …” não fica mais cortado, a linha do limite ficou bem visível e só a parte que passou do limite fica vermelha.',
      'Tocar na barra de uma pessoa em “Pessoas x limite” abre os lançamentos dela.',
    ],
  },
  {
    n: 19, date: '2026-11-10', title: 'Tutorial responde ao toque',
    items: [
      'No tutorial, tocar na parte destacada da tela agora avança para o próximo passo (antes o toque não fazia nada no celular).',
    ],
  },
  {
    n: 18, date: '2026-11-10', title: 'Limite por pessoa, com gráfico',
    items: [
      'Em Metas e limites, a meta de uma pessoa agora pode valer só para uma categoria. Exemplo: Ana em Lazer, R$ 200 por fatura.',
      'No gráfico “Gasto por responsável” da Visão geral, cada pessoa com limite ganha uma linha tracejada e a barra fica vermelha quando passa.',
      'Metas e limites ganhou o gráfico “Pessoas x limite”, com cada meta de pessoa ao lado do que ela já gastou.',
    ],
  },
  {
    n: 17, date: '2026-11-09', title: 'Previsão da fatura aberta',
    items: [
      'A Visão geral agora mostra quanto a fatura aberta deve fechar: o que você já lançou (parcelas incluídas), as assinaturas que ainda vão cair e a média dos gastos do dia a dia das últimas faturas.',
      'Se alguma assinatura detectada ainda não foi lançada no mês, um botão lança todas de uma vez, no mesmo dia do mês anterior.',
      'É só uma estimativa para você se planejar; o valor final é o do banco.',
    ],
  },
  {
    n: 16, date: '2026-11-09', title: 'Metas e limites, Configurações com abas e avisos',
    items: [
      'Nova tela “Metas e limites”: defina um limite por fatura para o total, uma categoria ou uma pessoa. A barra fica amarela perto do limite e vermelha quando passa, e o app sugere metas pela média dos meses anteriores.',
      'Nova tela “Configurações” com abas: tamanho do texto, densidade das listas, menos animações, tela inicial, itens do menu, formato de data e centavos, responsável e categoria padrão, e backup das suas configurações.',
      'Privacidade: o botão do cadeado no topo (ou Ctrl+H) esconde todos os valores em R$ quando alguém está olhando a sua tela.',
      'Avisos no topo do app: fatura perto de vencer, pessoas que ainda não pagaram faturas anteriores e metas no limite. Você liga e desliga cada um em Configurações > Avisos.',
      'O menu lateral ganhou seções e atalhos para Tutorial e Novidades. No celular, o botão “Mais” abre o menu completo. “Dados” agora se chama “Dados e backup” e fica só com nuvem, cópias, exportar e importar.',
    ],
  },
  {
    n: 15, date: '2026-11-09', title: 'Importar a fatura do Nubank (e de outros bancos)',
    items: [
      'Novo botão “Importar fatura do banco” em Faturas e em Dados. Escolha o CSV, o PDF ou a foto da fatura exportada e o robô lê tudo.',
      'Ele separa compras de pagamentos e estornos, acha as parcelas, descobre o mês da fatura (pelo nome do arquivo ou pelo fechamento do cartão) e classifica responsável e categoria: primeiro pelo seu histórico, depois pela categoria do banco, depois por palavras comuns.',
      'Você vê o resumo (total, comparação com o mês anterior, maiores categorias), corrige qualquer linha e só então importa. Nada é duplicado se você importar de novo.',
      'Agora dá para criar a fatura de qualquer mês, passado ou futuro, com “Criar fatura de outro mês”.',
    ],
  },
  {
    n: 14, date: '2026-11-09', title: 'Fatura certa pelo fechamento do cartão',
    items: [
      'Novo em Dados: “Meu cartão”. Informe o dia do vencimento e quantos dias antes a fatura fecha.',
      'Com isso, cada compra vai para a fatura certa pela data: se a fatura de Novembro já fechou, uma compra de 09/11 entra em Dezembro.',
      'Vale para o lançamento rápido, para o colar fatura (inclusive PDF e foto) e para a importação inteligente. No lançamento rápido aparece “Fatura de Dezembro 2026” e dá para escolher a fatura aberta se preferir.',
    ],
  },
  {
    n: 13, date: '2026-11-09', title: 'Lançar em vários meses',
    items: [
      'No lançamento rápido, escolha em quais faturas o gasto entra: toque em “Lançar em vários meses” e marque Novembro, Janeiro, Fevereiro… Cada mês recebe o valor cheio.',
      'Ou escreva do jeito que fala: “netflix 55,90 em janeiro, fevereiro e março”, “academia 99 nos próximos 3 meses”, “aluguel 1500 todo mês até junho”.',
      'Com parcelas (“2x”, “3x”), o app mostra na hora em quais meses cada parcela cai.',
    ],
  },
  {
    n: 12, date: '2026-11-09', title: 'Fatura em PDF ou foto',
    items: [
      'Em Faturas > Colar fatura, anexe o PDF da fatura do banco ou tire uma foto dela. O app lê o texto no próprio aparelho, sem enviar nada para fora.',
      'PDF escaneado ou foto também funcionam: o leitor de imagens reconhece o texto (na primeira vez pode levar alguns segundos).',
      'O texto lido cai na tela de conferência: você vê cada linha, desmarca o que não for gasto e só então importa. Datas como “05 NOV” e parcelas como “02/05” são entendidas.',
    ],
  },
  {
    n: 11, date: '2026-11-09', title: 'Radar e assinaturas',
    items: [
      'Novo Radar do mês na Visão geral: avisa cobrança duplicada, valor bem acima do seu normal, gasto novo e caro, e categoria que disparou. Toque em Ver para abrir os lançamentos, ou em Ignorar.',
      'Novo painel de Assinaturas e custos fixos: o app descobre sozinho o que se repete todo mês, soma o custo fixo e avisa quando uma assinatura sobe de preço ou para de ser cobrada.',
    ],
  },
  {
    n: 10, date: '2026-11-09', title: 'Robô de limpeza',
    items: [
      'Novo em Dados: o robô de limpeza acha descrições sujas do banco (“UBER *TRIP 8842” vira “Uber”) e tira códigos e letras maiúsculas.',
      'Ele também junta responsáveis e categorias repetidas, como “Transporte” e “Transportes”.',
      'Você vê tudo antes, desmarca o que não quiser e edita o nome novo. O app guarda uma cópia antes de mexer.',
    ],
  },
  {
    n: 9, date: '2026-11-09', title: 'Entrada que entende você',
    items: [
      'O lançamento rápido agora entende frases: “gastei 50 reais no mercado ontem com a Ana”, “notebook 2,5 mil em 10 vezes”, “farmácia 40 sexta”, “padaria 12 dia 5”.',
      'Colar do banco agora também lê notificações (“Compra aprovada de R$ 45,90 em PADARIA hoje”) e conversas do WhatsApp, usando quem mandou a mensagem como responsável.',
      'Tudo passa por uma conferência antes de entrar: você vê o que o robô entendeu e desmarca o que não quiser.',
    ],
  },
  {
    n: 8, date: '2026-11-09', title: 'Pix na cobrança e acerto de contas',
    items: [
      'Em Cobrança, informe sua chave Pix e um recado. Eles vão no fim de toda cobrança copiada, e ficam só neste aparelho.',
      'Com o seu nome preenchido, cada cobrança leva o Pix copia e cola já com o valor exato de cada pessoa.',
      'Novo “Tudo em aberto”: soma as faturas pendentes de cada pessoa em uma cobrança só, separada por mês.',
      'Novo “Copiar acerto do grupo”: uma mensagem com quanto cada um deve, pronta para a conversa.',
    ],
  },
  {
    n: 7, date: '2026-11-09', title: 'Robô de importação',
    items: [
      'Importe planilhas .xlsx ou .csv de qualquer formato, sem arrumar colunas: o robô descobre sozinho o que é data, título, valor, responsável e parcela.',
      'Antes de importar, você vê como ele entendeu e corrige qualquer coluna. Estornos e pagamentos são ignorados, e planilhas com vários meses viram uma fatura por mês.',
      'O resumo em texto da Visão geral agora pode ser ocultado (× nele ou em Dados > Aparência).',
    ],
  },
  {
    n: 6, date: '2026-11-09', title: 'Resumo em texto e categoria sozinha',
    items: [
      'A Visão geral agora tem uma frase que resume o mês: quanto gastou, como está contra o outro mês e o que puxou a diferença.',
      'Ao digitar um gasto novo, o app sugere a categoria sozinho: primeiro pelo seu histórico, depois por palavras comuns (mercado, uber, farmácia...).',
    ],
  },
  {
    n: 5, date: '2026-11-09', title: 'Busca global e filtros salvos',
    items: [
      'Nova lupa no topo (ou Ctrl+K e /): busca em todas as faturas de uma vez, por nome, pessoa, categoria, mês ou valor.',
      'Toque num resultado para abrir a fatura dele, já filtrada.',
      'Em Faturas, salve qualquer combinação de filtros e reuse com um toque. Exemplo: “Pendentes · Ana”.',
    ],
  },
  {
    n: 4, date: '2026-11-09', title: 'Mais leve e mais seguro',
    items: [
      'O app abre mais rápido: o pacote principal ficou quase metade do tamanho.',
      'Se algo inesperado acontecer, uma tela amigável permite recarregar ou baixar um backup, sem perder dados.',
      'Ao voltar a ter internet, a sincronização da conta retoma sozinha.',
      'Bastidores: testes automáticos que abrem o app no celular e no computador a cada alteração.',
    ],
  },
  {
    n: 3, date: '2026-11-09', title: 'Tour completo do app',
    items: [
      'O tour agora tem 21 passos e apresenta o app inteiro: Início, Faturas, Cobrança e Dados.',
      'Cada passo acende a parte real da tela e traz um exemplo de uso.',
      'Aprenda o lançamento rápido numa linha (mercado 150,90 3x @ana #casa ontem), os filtros, as ações em lote e a cobrança pelo WhatsApp.',
      'No fim, escolha entre lançar o primeiro gasto ou importar a planilha. Reveja quando quiser em Dados > Ajuda.',
    ],
  },
  {
    n: 2, date: '2026-11-08', title: 'Mais clareza e ajuda no começo',
    items: [
      'Tour interativo na primeira abertura: ele destaca os botões do app na tela e mostra exemplos. Dá para rever em Dados > Ajuda.',
      'Termos de uso e privacidade em linguagem simples.',
      'Aviso para quem usa sem conta, com atalho para criar a conta e guardar os dados na nuvem.',
      'Esta janela de novidades, para você saber o que mudou a cada atualização.',
    ],
  },
  {
    n: 1, date: '2026-11-08', title: 'Conta na nuvem',
    items: [
      'Entre com o e-mail: você recebe um código, sem precisar de senha.',
      'Seus dados ganham uma cópia segura na nuvem e sincronizam entre aparelhos.',
      'O app continua funcionando sem internet; a sincronização acontece sozinha.',
      'Em Dados, você pode sair da conta ou excluí-la quando quiser.',
    ],
  },
]

export const LATEST = ENTRIES[0].n

/** Entradas que a pessoa ainda não viu (no máximo 3, da mais nova para a mais antiga). */
export function pendingEntries(seen: number | null, entries: ChangelogEntry[] = ENTRIES): ChangelogEntry[] {
  return entries.filter((entry) => entry.n > (seen ?? 0)).slice(0, 3)
}
