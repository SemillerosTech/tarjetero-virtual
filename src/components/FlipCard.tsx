import { useState } from "react";
import type { CardData } from "@/data/cards";
import { RotateCcw } from "lucide-react";

interface FlipCardProps {
  card: CardData;
  isActive: boolean;
}

const FlipCard = ({ card, isActive }: FlipCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    if (isActive) setIsFlipped((prev) => !prev);
  };

  return (
    <div
      className="perspective-1000 w-full cursor-pointer select-none"
      style={{ maxWidth: 420 }}
      onClick={handleFlip}
    >
      <div
        className={`relative preserve-3d transition-transform duration-500 ease-in-out ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{ minHeight: 550 }}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-[url('/bg-tarjeta.jpg')] bg-cover bg-center p-8 card-shadow transition-all duration-300 hover:card-shadow-hover overflow-hidden">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex flex-col items-center justify-center">
            <span className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1A1A1A]/20 backdrop-blur-sm font-body text-sm font-semibold text-white">
              {card.id}
            </span>
            <img src="bellota-blue.png" alt="" className="w-24" />
            <h2 className="text-center font-display text-2xl leading-snug text-white md:text-2xl">
              {card.question}
            </h2>
            <p className="mt-8 flex items-center gap-1.5 font-body text-xs tracking-wide text-gray-300">
              <RotateCcw className="h-3.5 w-3.5" />
              Toca para voltear
            </p>
          </div>
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-lg bg-[url('/bg-tarjeta.jpg')] bg-cover bg-center card-shadow">
          <div className="absolute inset-0 bg-black/65" />
          <div className="relative z-10 h-full overflow-y-auto p-6 md:p-8">
            <img src="bellota-blue.png" alt="" className="w-24 mx-auto" />
            <BackSection
              title="Fundamento Logoterapéutico"
              content={card.foundation}
              accent
            />
            <BackSection
              title="La Voz de Viktor Frankl"
              content={card.franklQuote}
              italic
            />
            <BackSection
              title="Reflexión para Familias y Educadores"
              content={card.reflection}
            />
            <BackSection
              title="Conexión con Semilleros de Sentido"
              content={card.connection}
            />
            <BackSection
              title="Bibliografía Recomendada"
              content={card.bibliography}
              last
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface BackSectionProps {
  title: string;
  content: string;
  accent?: boolean;
  italic?: boolean;
  last?: boolean;
}

const BackSection = ({
  title,
  content,
  accent,
  italic,
  last,
}: BackSectionProps) => (
  <div className={`${last ? "" : "mb-5"}`}>
    <h3
      className={`mb-1.5 font-display text-sm tracking-wide font-bold ${
        accent ? "text-white" : "text-gray-300"
      }`}
    >
      {title}
    </h3>
    <p
      className={`font-body text-sm leading-relaxed text-white/90 ${
        italic ? "italic text-gray-200" : ""
      }`}
    >
      {content}
    </p>
  </div>
);

export default FlipCard;
