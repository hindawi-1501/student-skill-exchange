"use client";
 
import React from "react";
import { Code, Users, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { cn } from "@/lib/utils";
 
const features = [
  {
    title: "Master the Stack",
    description: "Sharpen your technical skills by teaching others or learning new technologies from peers who've mastered them.",
    icon: Code,
    color: "text-chart-1", 
    bg: "bg-chart-1/10",
  },
  {
    title: "Build Your Network",
    description: "Connect with like-minded students, form study groups, and start building your professional network before you graduate.",
    icon: Users,
    color: "text-chart-2", 
    bg: "bg-chart-2/10",
  },
  {
    title: "Earn Ratings",
    description: "Build a trustworthy profile with verified ratings and reviews that showcase your reliability and expertise to the community.",
    icon: Star,
    color: "text-chart-3", 
    bg: "bg-chart-3/10",
  },
];
 
export default function WhyExchangeSkills() {
  const { ref, isVisible } = useRevealOnScroll();
 
  return (
    <section
      id="why-exchange-skills"
      className="dark bg-background text-foreground py-12 relative overflow-hidden"
    >
      {}
      <div className="container mx-auto px-4 mb-12">
        <Separator className="bg-border/50" />
      </div>
 
      <div ref={ref} className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                data-index={i}
                className={cn(
                  "transition-all duration-700 ease-out transform",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <Card className="h-full bg-card/40 backdrop-blur-sm border-border/50 hover:bg-card/60 transition-colors duration-300">
                  <CardContent className="flex flex-col items-center text-center p-8 pt-8 gap-4">
                    <div
                      className={cn(
                        "p-4 rounded-2xl mb-2 transition-transform duration-300 hover:scale-110",
                        feature.bg,
                        feature.color
                      )}
                    >
                      <Icon className="w-10 h-10" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {feature.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}