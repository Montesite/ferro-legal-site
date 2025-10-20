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
    <section id="contato" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-foreground">
            Entre em contato
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
            Estamos prontos para atender você. Fale conosco e tire suas dúvidas
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="bg-background p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-primary mb-2">{item.title}</h3>
                      {item.link ? (
                        <a 
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-accent transition-colors whitespace-pre-line"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-muted-foreground whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-background p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">
              Localização
            </h3>
            <div className="aspect-video w-full rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3843.8!2d-54.6!3d-16.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDI4JzEyLjAiUyA1NMKwMzYnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Ferro Velho Auto Peças Leonardo"
              ></iframe>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button 
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-xl px-12 py-6 shadow-lg hover:shadow-xl transition-all"
              onClick={() => window.location.href = 'https://wa.me/5566999210061'}
            >
              <Phone className="mr-2 w-5 h-5" />
              Fale pelo WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
