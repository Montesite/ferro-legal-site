import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import Autoplay from "embla-carousel-autoplay";

import midia1 from "@/assets/gallery/midia_1.jpg";
import midia2 from "@/assets/gallery/midia_2.jpg";
import midia3 from "@/assets/gallery/midia_3.jpg";
import midia4 from "@/assets/gallery/midia_4.jpg";
import midia5 from "@/assets/gallery/midia_5.jpg";
import midia6 from "@/assets/gallery/midia_6.jpg";
import midia7 from "@/assets/gallery/midia_7.jpg";
import midia8 from "@/assets/gallery/midia_8.jpg";
import midia9 from "@/assets/gallery/midia_9.jpg";
import midia10 from "@/assets/gallery/midia_10.jpg";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: midia1, alt: "Peça automotiva - módulo ABS" },
    { src: midia2, alt: "Peça automotiva - bomba de freio ABS" },
    { src: midia3, alt: "Peças automotivas - cabeçotes de motor" },
    { src: midia4, alt: "Peça automotiva - corpo de borboleta" },
    { src: midia5, alt: "Peça automotiva - mecanismo de vidro elétrico" },
    { src: midia6, alt: "Peça automotiva - painel de instrumentos" },
    { src: midia7, alt: "Peça automotiva - corpo de borboleta" },
    { src: midia8, alt: "Peça automotiva - corpo de borboleta" },
    { src: midia9, alt: "Peça automotiva - mecanismo de vidro elétrico" },
    { src: midia10, alt: "Peça automotiva - motor de arranque Bosch" },
  ];

  return (
    <section id="galeria" className="py-12 sm:py-16 lg:py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-4 sm:mb-6 text-foreground">
            Galeria de peças
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-center text-muted-foreground mb-8 sm:mb-12 lg:mb-16 max-w-3xl mx-auto px-4">
            Confira algumas das peças automotivas disponíveis em nosso estoque
          </p>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 3000,
                stopOnInteraction: false,
                stopOnMouseEnter: false,
              }),
            ]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card 
                      className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-accent"
                      onClick={() => setSelectedImage(image.src)}
                    >
                      <CardContent className="flex aspect-square items-center justify-center p-0 overflow-hidden">
                        <img 
                          src={image.src} 
                          alt={image.alt}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full p-0 overflow-hidden">
          {selectedImage && (
            <img 
              src={selectedImage} 
              alt="Peça automotiva expandida" 
              className="w-full h-auto"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;