import beefLogo from "@/assets/beef-palmares-circle.png";
import eggsLogo from "@/assets/eggs-palmares-circle.png";
import fishLogo from "@/assets/fish-palmares-circle.png";

const BusinessUnitsSection = () => {
  const units = [
    {
      logo: beefLogo,
      name: "Beef Palmares",
      subtitle: "Pecuária",
      description: "A Beef Palmares é nossa frente de pecuária, voltada para criação de gado de corte com foco em manejo responsável e qualidade superior.",
      highlights: [
        "Manejo correto das pastagens",
        "Respeito às condições de conforto dos animais",
        "Genética e nutrição para carne de qualidade",
        "Preservação de áreas verdes e nascentes",
      ],
    },
    {
      logo: eggsLogo,
      name: "Eggs Palmares",
      subtitle: "Avicultura",
      description: "A Eggs Palmares é especializada em ovos caipira de galinhas criadas com foco total em bem-estar animal e qualidade.",
      highlights: [
        "Ovos caipira com gemas alaranjadas e sabor marcante",
        "Aves criadas com espaço e liberdade",
        "Produção sem uso indiscriminado de antibióticos",
        "Controles rigorosos de higiene e qualidade",
      ],
    },
    {
      logo: fishLogo,
      name: "Fish Palmares",
      subtitle: "Piscicultura",
      description: "A Fish Palmares dedica-se à criação de peixes em sistema tecnicamente conduzido e ambientalmente responsável.",
      highlights: [
        "Manejo da água com controle e monitoramento",
        "Densidade planejada para bem-estar e sanidade",
        "Alimentação de qualidade",
        "Respeito às normas ambientais e nascentes",
      ],
    },
  ];

  return (
    <section id="frentes" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Nossas Frentes de Atuação
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {units.map((unit, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow space-y-6 border border-border"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <img
                  src={unit.logo}
                  alt={unit.name}
                  className="w-32 h-32 object-contain"
                />
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{unit.name}</h3>
                  <p className="text-primary font-semibold">{unit.subtitle}</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {unit.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-sm uppercase tracking-wide">
                  Destaques
                </h4>
                <ul className="space-y-2">
                  {unit.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessUnitsSection;
