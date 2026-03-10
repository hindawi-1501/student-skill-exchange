import React from "react";
import { UserPlus, Search, CalendarCheck, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
 
export default function HowTheExchangeWorks() {
  const { ref, isVisible } = useRevealOnScroll();

  const steps = [
    {
      id: "01",
      title: "Create Profile",
      description: "Sign up and build your student profile. List the skills you can teach and the ones you want to learn.",
      icon: <UserPlus className="w-8 h-8 text-primary-foreground" />,
      color: "bg-primary",
    },
    {
      id: "02",
      title: "Search Expertise",
      description: "Browse the skill directory. Use our smart search to find peers offering the exact help you need.",
      icon: <Search className="w-8 h-8 text-secondary-foreground" />,
      color: "bg-secondary",
    },
    {
      id: "03",
      title: "Book Session",
      description: "Connect and schedule a session. Learn new skills 1-on-1 and rate your experience afterwards.",
      icon: <CalendarCheck className="w-8 h-8 text-accent-foreground" />,
      color: "bg-accent",
    },
  ];
 
  return (
    <section
      id="how-the-exchange-works"
      ref={ref}
      className={`dark bg-background text-foreground py-24 relative overflow-hidden transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] translate-y-1/2 pointer-events-none" />
 
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">
            Simple Process
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Start Swapping Skills in Minutes
          </h3>
          <p className="text-muted-foreground text-lg">
            Join the SkillSwap community and unlock a world of peer-to-peer learning with just three simple steps.
          </p>
        </div>
 
        <div className="relative">
          {}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-border -z-10">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-secondary to-accent opacity-50 w-full" 
            />
          </div>
 
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <div key={step.id} data-index={i} className="group relative">
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_-10px_var(--primary)] overflow-hidden">
                  {}
                  <div className="absolute -right-4 -bottom-8 text-[10rem] font-bold text-foreground/5 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:text-foreground/10 font-mono">
                    {step.id}
                  </div>
 
                  <CardHeader className="relative pb-2">
                    {}
                    <div className="flex justify-center md:justify-start mb-6">
                      <div className={`relative flex items-center justify-center w-24 h-24 rounded-2xl ${step.color} shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                        {step.icon}
                        {}
                        <div className="absolute inset-0 rounded-2xl bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                    </div>
                    
                    <CardTitle className="text-2xl font-bold text-center md:text-left group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
 
                  <CardContent>
                    <CardDescription className="text-base text-center md:text-left leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
                
                {}
                {i < steps.length - 1 && (
                  <div className="md:hidden absolute left-1/2 bottom-[-2rem] w-0.5 h-8 bg-border -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
 
        <div className="mt-16 text-center">
          <Button asChild size="lg" className="rounded-full px-8 text-lg h-14 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
            <Link to="/RegisterPage">
              Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}