import { Car, Wrench, Recycle, Package } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Car,
      title: "Compra de carros batidos",
      description: "Compramos veículos batidos ou acidentados com pagamento rápido e avaliação justa. Facilitamos todo o processo de documentação.",
    },
    {
      icon: Package,
      title: "Venda de peças automotivas",
      description: "Grande variedade de peças originais e seminovas de qualidade. Peças testadas e garantidas para diversos modelos de veículos.",
    },
    {
      icon: Wrench,
      title: "Oficina mecânica",
      description: "Serviços mecânicos especializados com profissionais experientes. Manutenção, reparos e instalação de peças.",
    },
    {
      icon: Recycle,
      title: "Reciclagem de sucatas",
      description: "Destinação ambientalmente correta de sucatas automotivas. Contribuímos para a sustentabilidade e preservação do meio ambiente.",
    },
  ];

  return (
    <section id="servicos" className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-4 sm:mb-6 text-foreground">
            Nossos serviços
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-center text-muted-foreground mb-8 sm:mb-12 lg:mb-16 max-w-3xl mx-auto px-4">
            Soluções completas para o setor automotivo com qualidade, confiança e compromisso ambiental
          </p>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl group"
                >
                  <CardHeader>
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                    </div>
                    <CardTitle className="text-xl sm:text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
