import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 sm:pt-20">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-4 sm:mb-6 animate-fade-in">
            Ferro Velho Auto Peças Leonardo
          </h1>
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary-foreground/90 mb-6 sm:mb-8 animate-fade-in leading-relaxed">
            Tradição familiar em Rondonópolis com soluções completas no setor automotivo: compra de carros batidos, venda de peças de qualidade, oficina mecânica e reciclagem sustentável de sucatas
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in">
            <Button 
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
              onClick={() => window.location.href = 'https://wa.me/5566999210061'}
            >
              Fale conosco
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="bg-white/10 text-primary-foreground border-white/60 hover:bg-white hover:text-primary font-semibold text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 backdrop-blur-sm w-full sm:w-auto"
              onClick={() => document.querySelector('#servicos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Nossos serviços
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
