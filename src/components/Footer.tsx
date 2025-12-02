import grupoPalmaresLogo from "@/assets/grupo-palmares-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          <img
            src={grupoPalmaresLogo}
            alt="Grupo Palmares"
            className="h-16 w-auto opacity-90"
          />
          
          <p className="text-center text-primary-foreground/80 max-w-2xl">
            Grupo Palmares - Qualidade, Sustentabilidade e Respeito do Campo para sua Mesa
          </p>

          <div className="border-t border-primary-foreground/20 pt-6 w-full text-center">
            <p className="text-sm text-primary-foreground/70">
              © {new Date().getFullYear()} Grupo Palmares. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
