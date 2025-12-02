import { TreePine, Droplet, Sprout, Recycle } from "lucide-react";

const SustainabilitySection = () => {
  const commitments = [
    {
      icon: TreePine,
      title: "Cuidado com Vegetação",
      description: "Preservação de áreas nativas e reflorestamento",
    },
    {
      icon: Droplet,
      title: "Gestão da Água",
      description: "Uso racional e proteção de nascentes",
    },
    {
      icon: Sprout,
      title: "Solo Saudável",
      description: "Práticas que mantêm a fertilidade do solo",
    },
    {
      icon: Recycle,
      title: "Redução de Desperdícios",
      description: "Eficiência em toda cadeia produtiva",
    },
  ];

  return (
    <section id="sustentabilidade" className="py-24 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Sustentabilidade e Bem-Estar Animal
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              No Grupo Palmares, sustentabilidade não é apenas um conceito, é um compromisso diário. 
              Garantimos o bem-estar animal em todas as etapas da criação, desde o nascimento até o 
              momento da comercialização, respeitando as características naturais de cada espécie.
            </p>

            <p className="text-lg leading-relaxed">
              Trabalhamos com uso racional de insumos e recursos naturais, sempre buscando reduzir 
              desperdícios em toda a cadeia produtiva. Nosso cuidado se estende ao solo, à água e à 
              vegetação nativa, elementos essenciais para a vida no campo.
            </p>

            <p className="text-lg leading-relaxed">
              O Grupo Palmares está em constante evolução, incorporando tecnologias e práticas 
              sustentáveis que nos permitem produzir com responsabilidade e visão de longo prazo. 
              Acreditamos que é nossa obrigação deixar um planeta melhor para as próximas gerações.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {commitments.map((commitment, index) => {
              const Icon = commitment.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 text-center space-y-4 shadow-md hover:shadow-lg transition-shadow border border-border"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{commitment.title}</h3>
                  <p className="text-sm text-muted-foreground">{commitment.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
