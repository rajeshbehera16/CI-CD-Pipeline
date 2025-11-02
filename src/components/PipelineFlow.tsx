import { GitBranch, Boxes, Package, Server, Cloud } from "lucide-react";

const stages = [
  { icon: GitBranch, title: "GitHub", color: "text-foreground" },
  { icon: Boxes, title: "Build", color: "text-warning" },
  { icon: Package, title: "Docker", color: "text-primary" },
  { icon: Server, title: "Local", color: "text-secondary" },
  { icon: Cloud, title: "K8s", color: "text-accent" },
];

const PipelineFlow = () => {
  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <div key={stage.title} className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative">
                  <div className={`p-6 rounded-2xl bg-card border border-border ${stage.color} transition-all hover:scale-110 hover:shadow-glow-primary`}>
                    <Icon size={32} />
                  </div>
                </div>
                {index < stages.length - 1 && (
                  <div className="hidden md:block w-12 h-0.5 bg-border relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary animate-flow"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex flex-col md:flex-row justify-between mt-6 gap-4 text-center">
          {stages.map((stage) => (
            <div key={stage.title} className="flex-1">
              <p className={`font-semibold ${stage.color}`}>{stage.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PipelineFlow;
