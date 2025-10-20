import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="Logo Ferro Velho Leonardo" className="h-16 w-auto" />
                <div>
                  <div className="text-sm font-bold">Ferro Velho</div>
                  <div className="text-xl font-bold text-accent">Leonardo</div>
                </div>
              </div>
              <p className="text-primary-foreground/80 text-sm">
                Tradição, qualidade e sustentabilidade sobre rodas
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 text-accent">Contato</h3>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <p>Avenida Goiânia, 1662</p>
                <p>Rondonópolis, MT</p>
                <p>(66) 99921-0061</p>
                <p>ferrovelholeonardo@outlook.com</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 text-accent">Redes sociais</h3>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/ferrovelholeonardo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com/ferrovelholeonardo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8 text-center">
            <p className="text-sm text-primary-foreground/60">
              © {currentYear} Ferro Velho Auto Peças Leonardo. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
