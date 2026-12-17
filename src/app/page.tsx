import Hero from "@/components/Hero";

/* The home screen is a single full-viewport board, like the reference video:
   no navbar, no frame, no page scroll. Every section opens full screen from
   its card (see HeroDeck). */
const Index = () => {
  return (
    <main className="h-[100dvh] overflow-hidden bg-neutral-300 text-foreground">
      <Hero />
    </main>
  );
};

export default Index;
