import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const GOOGLE_MAPS_URL =
  "https://maps.google.com/maps?sca_esv=4840bec288ff1e54&fvr=1&pvq=Cg0vZy8xMXZ0YnEwaDR3&vet=10CAAQoqAOahcKEwiY--zVu7WYAxUAAAAAHQAAAAAQGg..i&cs=1&um=1&ie=UTF-8&fb=1&gl=br&sa=X&ftid=0x94dce311561e389f:0x176d95bf5928a632";
const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.884571939599!2d-49.318929999999995!3d-25.4755295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce311561e389f%3A0x176d95bf5928a632!2sUnika%20-%20Odontologia%20Especializada!5e0!3m2!1spt-BR!2sbr!4v1796240104436!5m2!1spt-BR!2sbr";

const Location = () => {
  const openMaps = () => {
    window.open(GOOGLE_MAPS_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-3 md:mb-4">
            Nossa <span className="text-primary">Localização</span>
          </h2>
          <p className="text-base md:text-lg text-foreground/70">
            Atendimento em Curitiba, na Unika - Odontologia Especializada
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="space-y-5 md:space-y-6 order-2 md:order-1">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-xl md:text-2xl text-foreground mb-2">Endereço</h3>
                  <p className="text-foreground/70 text-sm md:text-base">
                    Unika - Odontologia Especializada
                  </p>
                  <p className="text-foreground/70 text-sm md:text-base mt-1">Curitiba - PR</p>
                </div>
              </div>

              <Button
                onClick={openMaps}
                className="w-full bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all py-5 md:py-4"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                Ver no Google Maps
              </Button>
            </div>

            <div className="relative h-[280px] md:h-[400px] rounded-2xl overflow-hidden border-2 border-primary/20 shadow-xl order-1 md:order-2">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                title="Localização da Unika - Odontologia Especializada em Curitiba"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
