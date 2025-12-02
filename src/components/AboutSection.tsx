import { Leaf, Heart, Shield, Sun } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Bem-Estar Animal",
      description: "Cuidado e respeito em todas as etapas da criação",
    },
    {
      icon: Leaf,
      title: "Recursos Naturais",
      description: "Uso responsável e consciente do meio ambiente",
    },
    {
      icon: Sun,
      title: "Práticas Sustentáveis",
      description: "Compromisso com a preservação do campo",
    },
    {
      icon: Shield,
      title: "Qualidade Garantida",
      description: "Alimentos seguros e rastreáveis",
    },
  ];

  return (
    <section id="quem-somos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Quem Somos
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              O Grupo Palmares é um grupo do agronegócio brasileiro que integra produção de carne bovina, 
              ovos caipira e peixes de qualidade. Atuamos com eficiência, responsabilidade social e profundo 
              cuidado com o meio ambiente.
            </p>

            <p className="text-lg leading-relaxed">
              Todas as nossas operações são conduzidas seguindo rigorosos princípios de sustentabilidade 
              e respeito. Acreditamos que é possível produzir alimentos de excelência enquanto cuidamos do 
              planeta e garantimos o bem-estar dos animais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 text-center space-y-4 hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
