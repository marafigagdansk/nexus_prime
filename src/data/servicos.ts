export interface ServicoItem {
  titulo: string;
  frase: string;
  descricao: string;
  entregas: string[];
  resultados: string[];
  pilar: string;
}

export const servicosData: Record<string, ServicoItem> = {
  "reestruturacao-financeira": {
    titulo: "Reestruturação Financeira",
    frase:
      "Restauramos a saúde financeira da sua empresa com diagnóstico preciso e planos de ação eficazes.",
    descricao:
      "A reestruturação financeira é o ponto de partida para empresas que enfrentam desafios de caixa, endividamento ou ineficiência na alocação de recursos. Nosso processo inicia com um diagnóstico completo para traçar o caminho mais eficiente até a recuperação.",
    entregas: [
      "Diagnóstico financeiro completo da empresa",
      "Análise e renegociação de passivos e dívidas",
      "Reestruturação do fluxo de caixa",
      "Plano de recuperação financeira documentado",
      "Relatório executivo de situação e projeções",
    ],
    resultados: [
      "Redução do endividamento e das despesas financeiras",
      "Melhoria imediata do fluxo de caixa operacional",
      "Maior capacidade de investimento e crescimento",
      "Tomada de decisão baseada em dados financeiros sólidos",
      "Credibilidade junto a instituições financeiras e investidores",
    ],
    pilar: "Inteligência Financeira",
  },
  "valuation-ma": {
    titulo: "Valuation & M&A",
    frase:
      "Avaliações precisas que maximizam o valor do seu negócio em transações estratégicas.",
    descricao:
      "Processos de fusão, aquisição ou captação de investimentos exigem análises rigorosas. Nossa equipe conduz avaliações técnicas baseadas em múltiplos métodos para garantir que você negocie com segurança e com o valor justo em mãos.",
    entregas: [
      "Laudos de Valuation (DCF, Múltiplos, Ativos)",
      "Due Diligence financeira e operacional",
      "Modelagem financeira e projeções de negócio",
      "Suporte na negociação e estruturação de deals",
      "Relatório confidencial de avaliação",
    ],
    resultados: [
      "Segurança nas transações de compra e venda",
      "Maximização do valor percebido pelo mercado",
      "Identificação de riscos antes do fechamento",
      "Melhor posição nas negociações com compradores/vendedores",
      "Decisões de M&A embasadas em dados concretos",
    ],
    pilar: "Inteligência Financeira",
  },
  "auditoria-processos": {
    titulo: "Auditoria de Processos",
    frase:
      "Mapeamos, analisamos e otimizamos os processos que sustentam o crescimento da sua empresa.",
    descricao:
      "Processos ineficientes geram custos ocultos, retrabalho e perda de competitividade. Nossa auditoria operacional identifica os gargalos e propõe melhorias concretas com foco em eficiência e resultado.",
    entregas: [
      "Mapeamento completo dos fluxos operacionais",
      "Análise de gargalos e ineficiências",
      "Indicadores de performance (KPIs) customizados",
      "Plano de melhoria contínua priorizado",
      "Relatório executivo com achados e recomendações",
    ],
    resultados: [
      "Redução de custos operacionais mensuráveis",
      "Eliminação de retrabalho e desperdícios",
      "Maior velocidade e qualidade nas entregas internas",
      "Processos documentados e escaláveis",
      "Equipe mais produtiva e alinhada",
    ],
    pilar: "Governança & Auditoria",
  },
  compliance: {
    titulo: "Compliance & Gestão de Riscos",
    frase:
      "Protegemos sua empresa com programas robustos de conformidade e gestão proativa de riscos.",
    descricao:
      "Em um ambiente regulatório cada vez mais complexo, estar em conformidade não é opcional. Desenvolvemos programas de compliance customizados e sistemas de gestão de riscos que protegem ativos e reputação.",
    entregas: [
      "Diagnóstico de conformidade regulatória",
      "Implementação de Programa de Integridade",
      "Mapeamento e avaliação de riscos corporativos",
      "Políticas e procedimentos internos",
      "Treinamento das equipes de gestão",
    ],
    resultados: [
      "Redução de multas e sanções regulatórias",
      "Proteção da reputação e da marca",
      "Cultura organizacional orientada à ética",
      "Maior confiança de investidores e parceiros",
      "Gestão de riscos preventiva e estruturada",
    ],
    pilar: "Governança & Auditoria",
  },
  "planejamento-tributario": {
    titulo: "Planejamento Tributário",
    frase:
      "Reduzimos legalmente a carga tributária para aumentar a competitividade e as margens do seu negócio.",
    descricao:
      "A carga tributária brasileira é uma das mais complexas do mundo. Um planejamento tributário bem estruturado pode representar economia significativa sem nenhum risco legal, liberando recursos para o crescimento.",
    entregas: [
      "Revisão do enquadramento tributário atual",
      "Planejamento de elisão fiscal legal",
      "Recuperação de créditos tributários",
      "Análise de regimes especiais e incentivos fiscais",
      "Relatório de oportunidades e economia projetada",
    ],
    resultados: [
      "Redução legal da carga tributária",
      "Recuperação de impostos pagos indevidamente",
      "Maior previsibilidade fiscal e orçamentária",
      "Competitividade ampliada no mercado",
      "Compliance fiscal sem riscos",
    ],
    pilar: "Inteligência Financeira",
  },
  "gestao-financeira": {
    titulo: "Gestão Financeira Integrada",
    frase:
      "Implantamos sistemas de gestão financeira que trazem controle, previsibilidade e clareza para o negócio.",
    descricao:
      "Muitas empresas crescem sem estruturar adequadamente sua gestão financeira. Implantamos processos, ferramentas e indicadores que transformam a área financeira em um centro estratégico de inteligência.",
    entregas: [
      "Estruturação da área de Controladoria",
      "Implantação de orçamento empresarial (budget)",
      "Dashboard de indicadores financeiros (KPIs)",
      "Conciliação e controles internos",
      "Relatórios gerenciais periódicos",
    ],
    resultados: [
      "Visibilidade em tempo real da situação financeira",
      "Decisões estratégicas baseadas em dados",
      "Previsibilidade de caixa e resultado",
      "Redução de surpresas e desvios orçamentários",
      "Área financeira estruturada para escalar",
    ],
    pilar: "Estratégia & Crescimento",
  },
  "planejamento-estrategico": {
    titulo: "Planejamento Estratégico",
    frase:
      "Construímos o roadmap que guia sua empresa do presente ao futuro que você deseja alcançar.",
    descricao:
      "Uma empresa sem planejamento estratégico claro perde oportunidades e desperdiça recursos. Estruturamos o planejamento de curto, médio e longo prazo com metodologias comprovadas e adaptadas à realidade do seu negócio.",
    entregas: [
      "Análise estratégica SWOT e PESTEL",
      "Definição de OKRs e metas anuais",
      "Roadmap estratégico de 3 a 5 anos",
      "Plano de ação com responsáveis e prazos",
      "Facilitação de workshops estratégicos com a liderança",
    ],
    resultados: [
      "Clareza sobre onde a empresa quer chegar",
      "Alinhamento da equipe de liderança",
      "Decisões de investimento mais assertivas",
      "Monitoramento eficiente do progresso",
      "Capacidade de adaptação rápida ao mercado",
    ],
    pilar: "Estratégia & Crescimento",
  },
  "gestao-custos": {
    titulo: "Gestão e Redução de Custos",
    frase:
      "Identificamos e eliminamos desperdícios para melhorar as margens sem comprometer a qualidade.",
    descricao:
      "Margens apertadas exigem gestão de custos precisa. Nossa metodologia analisa toda a cadeia de custos da empresa para identificar oportunidades de redução sustentável sem impactar a qualidade dos produtos ou serviços.",
    entregas: [
      "Análise detalhada da estrutura de custos",
      "Benchmarking setorial de referência",
      "Identificação de oportunidades de redução",
      "Plano de implementação de cortes sustentáveis",
      "Relatório de impacto e projeção de economias",
    ],
    resultados: [
      "Melhoria das margens operacionais",
      "Eliminação de gastos desnecessários",
      "Maior competitividade de preços no mercado",
      "Liberação de recursos para investimento",
      "Cultura de eficiência instalada na organização",
    ],
    pilar: "Estratégia & Crescimento",
  },
  "due-diligence": {
    titulo: "Due Diligence",
    frase:
      "Investigações aprofundadas que eliminam riscos antes de decisões críticas de negócio.",
    descricao:
      "Antes de investir, adquirir ou se associar, você precisa de certeza. Nossa due diligence revela o real estado financeiro, operacional e legal da empresa-alvo, protegendo você de surpresas após a assinatura do contrato.",
    entregas: [
      "Due Diligence financeira completa",
      "Due Diligence operacional e de processos",
      "Análise de contingências e passivos ocultos",
      "Avaliação de ativos e contratos",
      "Relatório executivo com matriz de riscos",
    ],
    resultados: [
      "Decisão de investimento informada e segura",
      "Identificação de passivos ocultos",
      "Melhor posição de negociação",
      "Redução do risco pós-aquisição",
      "Proteção jurídica e financeira do investidor",
    ],
    pilar: "Governança & Auditoria",
  },
};
