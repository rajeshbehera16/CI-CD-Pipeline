const Hero = () => {
  return (
    <section className="relative overflow-hidden py-20 px-6">
      <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
      <div className="relative max-w-6xl mx-auto text-center animate-fade-in">
        <div className="inline-block mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
          <span className="text-primary font-semibold">🚀 DevOps Made Simple</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          Modern CI/CD Pipeline
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Learn how to build a robust, production-ready deployment pipeline using industry-standard tools like Jenkins, Docker, and Kubernetes
        </p>
      </div>
    </section>
  );
};

export default Hero;
