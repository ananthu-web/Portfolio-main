const FloatingElements = () => {
  return (
    <>
      {/* Decorative 3D sphere top right */}
      <div className="absolute top-20 right-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 neumorphic animate-float opacity-60" />
      
      {/* Decorative ring bottom left */}
      <div className="absolute bottom-20 left-10 w-40 h-40 rounded-full border-8 border-primary/20 animate-float" style={{ animationDelay: "1s" }} />
      
      {/* Small sphere mid-left */}
      <div className="absolute top-1/2 left-20 w-16 h-16 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 neumorphic animate-float" style={{ animationDelay: "2s" }} />
    </>
  );
};

export default FloatingElements;
