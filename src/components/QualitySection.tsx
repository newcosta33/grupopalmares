import { CheckCircle, Award, TrendingUp } from "lucide-react";

const QualitySection = () => {
  const pillars = [
    {
      icon: CheckCircle,
      title: "Padrões Rígidos",
      description: "Seleção, higiene e rastreabilidade em todas as etapas",
    },
    {
      icon: Award,
      title: "Tradição e Excelência",
      description: "Experiência do campo unida à gestão profissional",
    },
    {
      icon: TrendingUp,
      title: "Visão de Longo Prazo",
      description: "Investimento contínuo em tecnologia e pessoas",
    },
  ];

  return (
    <section id="qualidade" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Compromisso com Qualidade
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg leading-relaxed text-center">
              O Grupo Palmares trabalha com padrões rígidos de seleção, higiene e rastreabilidade, 
              desde a fazenda até o cliente. Cada produto que sai de nossas instalações carrega o 
              compromisso com a excelência e a transparência.
            </p>

            <p className="text-lg leading-relaxed text-center">
              Nosso foco é unir a tradição de quem vive o campo com gestão profissional e visão de 
              longo prazo. Investimos em tecnologia, capacitação e processos que garantem a melhor 
              experiência para nossos parceiros e consumidores finais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl p-8 text-center space-y-4 shadow-md hover:shadow-lg transition-shadow border border-border"
                >
                  <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-10 h-10 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{pillar.title}</h3>
                  <p className="text-muted-foreground">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualitySection;
