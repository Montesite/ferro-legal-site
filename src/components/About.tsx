import workshopImg from "@/assets/workshop.jpg";

const About = () => {
  return (
    <section id="sobre" className="py-12 sm:py-16 lg:py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12 lg:mb-16 text-foreground">
            Nossa história
          </h2>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-primary">Tradição que vem de família</h3>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Leonardo nasceu em um ferro velho em Goiás e aprendeu o ofício com dedicação e admiração pelo trabalho do pai. Com essa bagagem de conhecimento e valores, continuou o negócio familiar trazendo a experiência para Rondonópolis.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                A Ferro Velho Auto Peças Leonardo atua com o objetivo de gerar empregos, oferecer benefícios aos clientes e manter um forte compromisso com o meio ambiente através da reciclagem responsável de sucatas automotivas.
              </p>
              <div className="pt-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span className="text-base sm:text-lg font-semibold text-primary">Qualidade garantida</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span className="text-base sm:text-lg font-semibold text-primary">Preços justos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span className="text-base sm:text-lg font-semibold text-primary">Compromisso ambiental</span>
                </div>
              </div>
            </div>

            <div className="relative mt-8 md:mt-0">
              <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg"></div>
              <img 
                src={workshopImg} 
                alt="Oficina mecânica com peças automotivas organizadas" 
                className="relative rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>

          <div className="mt-12 sm:mt-16 text-center px-4">
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary italic">
              "Peças boas, preço justo e confiança de verdade"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
