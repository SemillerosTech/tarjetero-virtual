import CardCarousel from "@/components/CardCarousel";
import { cardsData } from "@/data/cards";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <header className="mb-10 text-center animate-fade-in">
        <img src="/logo-tarjetero.svg" alt="Logo" className="h-16 mx-auto" />
      </header>

      <CardCarousel cards={cardsData} />
    </div>
  );
};

export default Index;
