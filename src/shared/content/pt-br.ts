import type { LandingContent } from './types';
import { PRODUCT_VERSION } from './version';

export const ptBr: LandingContent = {
  lang: { href: '/en/', label: 'EN', title: 'English version' },
  nav: { project: 'O projeto', problem: 'O problema', flow: 'Fluxo', features: 'Funcionalidades', differentials: 'Recursos', access: 'Acesso', tech: 'Tecnologia', docs: 'Documentação', profile: 'Autor' },
  hero: {
    version: `v${PRODUCT_VERSION}`,
    title: 'sistema em uso em uma escola estadual',
    stats: [
      { value: '195', label: 'equipamentos controlados' },
      { value: '+309', label: 'chamados atendidos' },
      { value: '+2.107', label: 'equipamentos emprestados' }
    ],
    primary: 'Acessar o sistema',
    secondary: 'Ver código no GitHub',
    note: 'Abre em Guest Mode: somente leitura, sem cadastro.'
  },
  flow: {
    title: 'Do empréstimo à devolução em quatro passos',
    lead: 'Cada passo atualiza o estoque na hora, para que o saldo disponível seja sempre o real.',
    steps: [
      { title: 'Registrar', text: 'Informe solicitante, responsável, data e hora e os itens com suas quantidades.' },
      { title: 'Validar o estoque', text: 'Se não houver saldo disponível suficiente, o registro é bloqueado.' },
      { title: 'Devolver', text: 'Na lista de abertos, confirme a devolução com data e hora. Os itens voltam ao estoque.' },
      { title: 'Consultar o histórico', text: 'Todo empréstimo fica registrado com status Aberto ou Devolvido.' },
    ],
  },
  features: {
    title: 'Cada painel tem uma função',
    rows: [
      {
        
        title: 'Empréstimos e devoluções',
        text: 'Registre empréstimos com vários itens e processe devoluções a partir da lista de empréstimos em aberto.',
        points: [
          'Itens podem ser editados antes da devolução',
          'Baixa de estoque atômica, segura contra concorrência',
          'Observação opcional em cada empréstimo',
        ],
        shot: { key: 'emprestimos', label: 'Captura do painel de devoluções', alt: 'Tela Devoluções do eduAssets, com empréstimos em aberto, equipamentos pendentes e painel para confirmar uma devolução.', caption: 'Devoluções: empréstimos em aberto e detalhes do registro selecionado.', hint: 'Lista de abertos e painel de detalhes' },
      },
      {
        
        title: 'Dashboard de estoque e histórico',
        text: 'Total, disponíveis, emprestados, em manutenção e quebrados em cards de resumo. O estoque é listado por categoria e o histórico traz todos os empréstimos.',
        points: [
          'Busca por categoria, solicitante, responsável ou número',
          'Resumo detalhado por categoria',
          'Exportação do estoque e do histórico',
        ],
        shot: { key: 'dashboard', label: 'Captura do dashboard de estoque', alt: 'Tela Dashboard do eduAssets na aba Estoque, com indicadores de equipamentos e tabela por categoria com quantidades totais, disponíveis e quebradas.', caption: 'Dashboard de estoque: indicadores gerais e disponibilidade dos equipamentos por categoria.', hint: 'Cards de resumo e aba Estoque' },
      },
      {
        
        title: 'Controle de ocorrências',
        text: 'Registre observações, manutenções e equipamentos quebrados. Ao resolver um registro, descreva a solução aplicada e o item volta ao estoque.',
        points: [
          'Observação não altera o estoque',
          'Manutenção e quebra retiram o item do estoque disponível',
          'Histórico de registros resolvidos, com as medidas tomadas',
        ],
        shot: { key: 'controle', label: 'Captura do painel de controle', alt: 'Tela Controle do eduAssets, com indicadores de observações, manutenções e equipamentos quebrados e uma lista de ocorrências.', caption: 'Controle: indicadores e registros de observação, manutenção e quebra.', hint: 'Registros em aberto e resolvidos' },
      },
    ],
    effects: {
      title: 'Para onde vai cada item',
      lead: 'O estoque muda a cada ação, sem edição manual.',
      items: [
        { tone: 'neutral', action: 'Empréstimo', effect: 'Disponível → Emprestado' },
        { tone: 'success', action: 'Devolução', effect: 'Emprestado → Disponível' },
        { tone: 'warning', action: 'Manutenção', effect: 'Disponível → Em manutenção' },
        { tone: 'error', action: 'Quebra', effect: 'Disponível → Quebrado' },
        { tone: 'success', action: 'Resolver registro', effect: 'Manutenção ou quebra → Disponível' },
      ],
    },
  },
  differentials: {
    title: 'Recursos do projeto',
    lead: 'Além dos painéis, o que o sistema oferece no uso diário.',
    items: [
      { title: 'Guest Mode', text: 'Qualquer pessoa explora o sistema em modo leitura, sem cadastro.' },
      { title: 'Permissões no backend', text: 'A restrição por nível não depende só da interface: toda rota de escrita valida o token.' },
      { title: 'Estoque consistente', text: 'Baixa atômica por transação e bloqueio do registro quando falta saldo.' },
      { title: 'RFID opcional', text: 'Login por cartão com Raspberry Pi ou Arduino Nano. O login por senha continua disponível.' },
      { title: 'Exportação', text: 'Histórico de empréstimos e inventário em CSV, Excel ou PDF.' },
      { title: 'Português e inglês', text: 'Interface nos dois idiomas, com modo claro, escuro ou do sistema.' },
    ],
  },
  access: {
    title: 'Três níveis de acesso',
    lead: 'A restrição existe na interface e é aplicada também no backend.',
    levels: [
      { name: 'Convidado', can: 'Entra sem login. Visualiza Dashboard, histórico e estoque. Não cria, edita nem exclui.' },
      { name: 'Editor', can: 'Registra empréstimos, processa devoluções e cria ou edita registros de Controle.' },
      { name: 'Administrador', can: 'Acesso total: Cadastros, exclusão de registros, troca de senha e cartões RFID.' },
    ],
    securityTitle: 'Proteções',
    security: [
      'Autenticação por JWT e senhas com hash bcrypt',
      'Cabeçalhos de segurança (helmet) e limite de tentativas de login',
      'Validação de toda requisição de escrita com Zod',
      'Sessão de administrador expira após 30 minutos de inatividade',
    ],
  },
  rfid: {
    title: 'Login por cartão RFID',
    lead: 'O usuário encosta o cartão no leitor e entra sem digitar senha.',
    video: { key: 'rfid-login', label: 'Demonstração do leitor RFID', alt: 'Vídeo sem áudio mostrando uma mão aproximar uma etiqueta e um cartão RFID de um sensor conectado por fios a um microcomputador.', caption: 'Teste do leitor RFID: etiquetas são aproximadas do sensor conectado ao microcomputador.', hint: 'Etiqueta e cartão aproximados do sensor RFID' },
    photos: [
    { alt: 'Placa leitora RFID conectada por fios a um Raspberry Pi sobre uma bancada.', caption: 'Hardware RFID: leitor, conexões e microcomputador.' },
    { alt: 'Bancada de informática com o sistema eduAssets aberto em um monitor e o leitor RFID conectado sobre a mesa.', caption: 'Bancada de testes com o eduAssets e o conjunto de leitura RFID.' },
  ],
    steps: [
      { title: 'Cadastro do cartão', text: 'O administrador gera um token em Cadastros → Usuários e grava no cartão. O servidor guarda só o hash.' },
      { title: 'Leitura', text: 'Um serviço em Python, em um Raspberry Pi ou Arduino Nano, lê o cartão e envia o token ao backend.' },
      { title: 'Login', text: 'O backend valida o token e avisa as abas abertas por WebSocket. A sessão inicia sozinha.' },
    ],
    note: 'O leitor emite sons distintos para cartão detectado, sucesso e erro. O RFID nunca é obrigatório.',
  },
  project: {
    title: 'Do desafio operacional à implementação full-stack',
    lead: 'Sistema web full-stack para controle de estoque, empréstimos, devoluções e ocorrências de equipamentos escolares.',
    challenge: { title: 'O desafio', text: 'Escolas frequentemente controlam notebooks, tablets e acessórios em folhas de papel preenchidas à mão ou em planilhas dispersas, dificultando saber o que está disponível, emprestado, em manutenção ou quebrado.', photo: { alt: 'Duas pranchetas com folhas de retirada e devolução preenchidas à mão, cheias de rasuras e linhas incompletas, ao lado de um relatório de equipamentos impresso pelo sistema. Os nomes estão desfocados.', caption: 'Antes do sistema: folhas de papel com rasuras, quantidades somadas à mão e devoluções sem horário. À direita, o relatório gerado pelo eduAssets.' }, questionsTitle: 'O painel responde, sem precisar abrir planilhas:', questions: [
      'Quantos equipamentos existem e quantos estão disponíveis?',
      'O que está emprestado, e para quem?',
      'O que está em manutenção?',
      'O que está quebrado?',
      'O que foi emprestado e devolvido recentemente?'
    ] },
    solution: { title: 'A solução', text: 'O eduAssets centraliza estoque, empréstimos, devoluções, ocorrências, permissões e exportação de relatórios em uma aplicação web.', photo: { alt: 'Monitor com o eduAssets aberto no balcão de empréstimos de uma biblioteca escolar, com estantes de livros ao fundo.', caption: 'O eduAssets em uso na biblioteca de uma escola estadual.' } },
    scopeTitle: 'O que foi desenvolvido',
    scope: [
      { title: 'Frontend', text: 'TypeScript, Vite e arquitetura feature-first.' },
      { title: 'API REST', text: 'Node.js, Express 5, Prisma e Zod.' },
      { title: 'Banco de dados', text: 'PostgreSQL gerenciado no Neon.' },
      { title: 'Acesso e permissões', text: 'JWT, controle de sessão e níveis de acesso por responsabilidade.' },
      { title: 'RFID opcional', text: 'Integração com Raspberry Pi ou Arduino Nano.' },
      { title: 'Entrega', text: 'CI/CD, deploy da aplicação e API, e documentação operacional.' }
    ],
    decisionsTitle: 'Decisões de arquitetura',
    decisions: [
      { title: 'Por que o banco fica na Neon?', text: 'A VM Oracle possui apenas 1 GB de RAM. Manter o PostgreSQL gerenciado reduz consumo de memória, simplifica backups e separa a disponibilidade do banco da máquina da API.' },
      { title: 'Por que o frontend é separado da API?', text: 'O frontend estático pode ser servido globalmente pelo Cloudflare Pages, enquanto a API permanece em uma VM com controle operacional independente.' },
      { title: 'Por que existe Guest Mode?', text: 'Para permitir avaliação e interação imediata do sistema sem criar contas ou expor credenciais administrativas.' },
      { title: 'Por que RFID é opcional?', text: 'O sistema continua útil com login convencional e pode receber hardware quando for hospedado localmente ou quando a operação justificar o investimento.' }
    ]
  },
  tech: {
    title: 'Stack',
    groups: [
      { area: 'Frontend', items: [
        { name: 'TypeScript', brand: 'typescript' }, { name: 'Vite', brand: 'vite' },
        { name: 'CSS custom properties', brand: 'css' }, { name: 'Arquitetura feature-first', icon: 'code' },
      ] },
      { area: 'Backend e API', items: [
        { name: 'Node.js', brand: 'nodedotjs' }, { name: 'Express 5', brand: 'express' },
        { name: 'Prisma', brand: 'prisma' }, { name: 'Zod', brand: 'zod' },
      ] },
      { area: 'Banco de dados', items: [
        { name: 'PostgreSQL', brand: 'postgresql' }, { name: 'Neon', brand: 'neon' },
      ] },
      { area: 'Hardware opcional', items: [
        { name: 'Python', brand: 'python' }, { name: 'Raspberry Pi', brand: 'raspberrypi' },
        { name: 'Arduino Nano', brand: 'arduino' }, { name: 'Leitor RFID', icon: 'contactless' },
      ] },
      { area: 'Hospedagem e infraestrutura', items: [
        { name: 'Cloudflare Pages', brand: 'cloudflarepages' }, { name: 'Oracle Cloud', icon: 'cloud' },
        { name: 'Docker', brand: 'docker' }, { name: 'Nginx', brand: 'nginx' },
      ] },
    ],
  },
  docs: {
    title: 'Guias do projeto',
    lead: 'Consulte os materiais de uso, arquitetura, API, desenvolvimento, implantação, hospedagem e operação.',
    groups: [
      { title: 'Visão geral', items: [
        { icon: 'description', title: 'Apresentação do projeto', file: 'LEIAME.md' },
        { icon: 'menu_book', title: 'Manual do usuário', file: 'MANUAL_USUARIO.md' },
      ] },
      { title: 'Arquitetura e dados', items: [
        { icon: 'architecture', title: 'Arquitetura', file: 'ARQUITETURA.md' },
        { icon: 'database', title: 'Modelo de dados', file: 'MODELO_DE_DADOS.md' },
        { icon: 'description', title: 'Referência da API', file: 'REFERENCIA_API.md' },
      ] },
      { title: 'Desenvolvimento e implantação', items: [
        { icon: 'code', title: 'Guia de desenvolvimento', file: 'DESENVOLVIMENTO.md' },
        { icon: 'cloud', title: 'Guia de implantação', file: 'GUIA_IMPLANTACAO.md' },
        { icon: 'menu_book', title: 'Hospedagem e operação', file: 'Hospedagem.md' },
      ] },
      { title: 'Operação e evolução', items: [
        { icon: 'history', title: 'Operação e recuperação', file: 'OPERACAO_E_RECUPERACAO.md' },
        { icon: 'history', title: 'Changelog', file: 'CHANGELOG.md' },
        { icon: 'route', title: 'Roadmap', file: 'ROADMAP.md' },
      ] },
    ],
  },
  cta: {
    title: 'Explore o sistema',
    text: 'Abra o eduAssets em Guest Mode e navegue pelos painéis, sem cadastro.',
    primary: 'Acessar o sistema',
    secondary: 'Ver código no GitHub',
  },
  profile: {
    lead: 'Sou desenvolvedor, técnico em informática e estudante de Engenharia da Computação.',
    name: 'Thiago da Silva',
    location: 'São Paulo, Brasil',
    photoAlt: 'Retrato de Thiago da Silva usando óculos, camisa azul-escura e jaqueta clara.',
    github: 'https://github.com/dasilva-thiago'
  },
  footer: { status: `Versão ${PRODUCT_VERSION} oficial`, contact: 'thiagosilva785@gmail.com' },
};
