import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      content: "(66) 99921-0061",
      link: "https://wa.me/5566999210061",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "ferrovelholeonardo@outlook.com",
      link: "mailto:ferrovelholeonardo@outlook.com",
    },
    {
      icon: MapPin,
      title: "Endereço",
      content: "Avenida Goiânia, 1662 - Rondonópolis, MT",
      link: "https://www.google.com/maps/search/?api=1&query=Avenida+Goiânia+1662+Rondonópolis+MT",
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      content: "Segunda a sexta: 07:00 às 17:00\nSábado: 07:00 às 12:00",
    },
  ];

  return (
    <section id="contato" className="py-12 sm:py-16 lg:py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-4 sm:mb-6 text-foreground">
            Entre em contato
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-center text-muted-foreground mb-8 sm:mb-12 lg:mb-16 max-w-3xl mx-auto px-4">
            Estamos prontos para atender você. Fale conosco e tire suas dúvidas
          </p>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="bg-background p-4 sm:p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base sm:text-lg font-bold text-primary mb-2">{item.title}</h3>
                      {item.link ? (
                        <a 
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm sm:text-base text-muted-foreground hover:text-accent transition-colors whitespace-pre-line break-words"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base text-muted-foreground whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 sm:mt-12 text-center">
            <Button 
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base sm:text-lg lg:text-xl px-8 sm:px-12 py-5 sm:py-6 shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
              onClick={() => window.location.href = 'https://wa.me/5566999210061'}
            >
              <Phone className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
              Fale pelo WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
