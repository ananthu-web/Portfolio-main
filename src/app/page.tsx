import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

/* The home screen is a single full-viewport board. It does not scroll:
   every section opens full screen from its card (see HeroDeck). */
const Index = () => {
  return (
    <main className="h-[100dvh] overflow-hidden bg-background text-foreground">
      <Navbar />
      <Hero />
    </main>
  );
};

export default Index;
