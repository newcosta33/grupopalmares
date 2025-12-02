import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contato");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted to-background pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
            Alimentos do Campo,{" "}
            <span className="text-primary">Produção Responsável</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            Grupo empresarial do agronegócio comprometido com qualidade, sustentabilidade e bem-estar animal
          </p>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            O Grupo Palmares atua em três frentes essenciais do agronegócio brasileiro: pecuária, avicultura e piscicultura. 
            Nosso propósito é unir tradição do campo com gestão moderna, entregando alimentos de qualidade com total respeito 
            às pessoas, aos animais e ao planeta.
          </p>

          <div className="pt-6">
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 group"
            >
              Fale com a Gente
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
