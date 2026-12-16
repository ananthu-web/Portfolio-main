"use client";

const FloatingElements = () => {
  return (
    <>
      {/* Top right - Large gradient sphere */}
      <div 
        className="absolute top-24 right-[15%] w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/5 neumorphic animate-float opacity-70"
      />
      
      {/* Top left - Small accent dot */}
      <div 
        className="absolute top-32 left-[10%] w-8 h-8 rounded-full bg-primary/40 animate-float"
        style={{ animationDelay: "0.5s" }}
      />
      
      {/* Mid right - Ring */}
      <div 
        className="absolute top-[45%] right-[8%] w-20 h-20 rounded-full border-4 border-primary/25 animate-float"
        style={{ animationDelay: "1s" }}
      />
      
      {/* Mid left - Medium sphere */}
      <div 
        className="absolute top-[40%] left-[5%] w-14 h-14 rounded-full bg-gradient-to-br from-accent/25 to-accent/5 neumorphic animate-float opacity-60"
        style={{ animationDelay: "1.5s" }}
      />
      
      {/* Bottom right - Small dot */}
      <div 
        className="absolute bottom-32 right-[12%] w-6 h-6 rounded-full bg-accent/30 animate-float"
        style={{ animationDelay: "2s" }}
      />
      
      {/* Bottom left - Large ring */}
      <div 
        className="absolute bottom-24 left-[8%] w-28 h-28 rounded-full border-6 border-primary/15 animate-float"
        style={{ animationDelay: "2.5s" }}
      />
      
      {/* Center right - Tiny accent */}
      <div 
        className="absolute top-[60%] right-[20%] w-4 h-4 rounded-full bg-primary/50 animate-float"
        style={{ animationDelay: "3s" }}
      />
    </>
  );
};

export default FloatingElements;
