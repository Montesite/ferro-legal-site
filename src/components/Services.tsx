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
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
            Nossos serviços
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Soluções completas para o setor automotivo com qualidade, confiança e compromisso ambiental
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className="border-2 hover:border-accent transition-all duration-300 hover:shadow-xl group"
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-lg text-muted-foreground leading-relaxed">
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
