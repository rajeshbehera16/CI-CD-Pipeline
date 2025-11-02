import { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

interface StageCardProps {
  number: string;
  title: string;
  goal: string;
  steps: string[];
  tools: string[];
  codeExample?: ReactNode;
  color: "primary" | "warning" | "secondary" | "accent";
}

const colorClasses = {
  primary: "border-primary/50 hover:border-primary",
  warning: "border-warning/50 hover:border-warning",
  secondary: "border-secondary/50 hover:border-secondary",
  accent: "border-accent/50 hover:border-accent",
};

const StageCard = ({ number, title, goal, steps, tools, codeExample, color }: StageCardProps) => {
  return (
    <Card className={`bg-gradient-card border-2 transition-all duration-300 ${colorClasses[color]} hover:shadow-glow-primary animate-fade-in`}>
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className={`text-4xl font-bold text-${color}`}>{number}</div>
          <div className="flex-1">
            <CardTitle className="text-2xl mb-2">{title}</CardTitle>
            <CardDescription className="text-base">
              <span className="font-semibold text-foreground">Goal:</span> {goal}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Collapsible>
          <CollapsibleTrigger className="flex items-center justify-between w-full p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
            <span className="font-semibold">View Steps</span>
            <ChevronDown className="transition-transform duration-200" />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4 space-y-3">
            <ol className="list-decimal list-inside space-y-2">
              {steps.map((step, index) => (
                <li key={index} className="text-muted-foreground leading-relaxed">{step}</li>
              ))}
            </ol>
            {codeExample && (
              <div className="mt-4 p-4 rounded-lg bg-background/50 border border-border overflow-x-auto">
                {codeExample}
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>
        
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          <span className="text-sm font-semibold text-muted-foreground">Tools:</span>
          {tools.map((tool) => (
            <Badge key={tool} variant="secondary" className="bg-muted">
              {tool}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default StageCard;
