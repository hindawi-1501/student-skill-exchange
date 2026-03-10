import React from "react";
import { Database, Server, Atom, Terminal, CircleCheck, Code, Cpu, Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

const stackItems = [
  {
    id: "mongodb",
    title: "MongoDB",
    icon: <Database className="size-6 text-chart-2" />,
    description: "A flexible NoSQL database chosen to store complex, nested student profiles and diverse skill sets without rigid schema constraints.",
  },
  {
    id: "express",
    title: "Express.js",
    icon: <Server className="size-6 text-chart-4" />,
    description: "Minimalist web framework providing a robust set of features for our API, handling student search queries and booking routes efficiently.",
  },
  {
    id: "react",
    title: "React",
    icon: <Atom className="size-6 text-chart-3" />,
    description: "Component-based library ensuring a dynamic, responsive user interface for the dashboard, messaging system, and skill marketplace.",
  },
  {
    id: "nodejs",
    title: "Node.js",
    icon: <Terminal className="size-6 text-primary" />,
    description: "High-performance runtime environment that powers our real-time features like instant messaging and live session updates.",
  },
];

export default function OurTechStackJourney() {
  const { ref: sectionRef, isVisible } = useRevealOnScroll()

  return (
    <section
      id="our-tech-stack-journey"
      ref={sectionRef}
      className="relative w-full py-24 overflow-hidden bg-background text-foreground"
    >
      {}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          
          {}
          <div className="w-full max-w-xl mx-auto lg:mx-0 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden border border-border bg-card/30 backdrop-blur-md shadow-2xl shadow-primary/5">
              {}
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/80 border-b border-border">
                <div className="size-3 rounded-full bg-destructive/80" />
                <div className="size-3 rounded-full bg-chart-2/80" />
                <div className="size-3 rounded-full bg-chart-3/80" />
                <div className="ml-auto text-xs font-mono text-muted-foreground opacity-70">
                  schema.js — mongo-models
                </div>
              </div>

              {}
              <div className="bg-[#0d1117] p-0">
                <ScrollArea className="h-[400px] w-full">
                  <div className="p-6 font-mono text-sm leading-relaxed">
                    <div className="text-muted-foreground mb-4">
                      
                    </div>
                    
                    <div className="space-y-1">
                      <div className="flex">
                        <span className="text-chart-4 mr-2">const</span>
                        <span className="text-chart-3">UserSchema</span>
                        <span className="text-foreground mx-2">=</span>
                        <span className="text-chart-4">new</span>
                        <span className="text-chart-2 ml-2">mongoose.Schema</span>
                        <span className="text-foreground">({`{`}</span>
                      </div>

                      <div className="pl-4">
                        <span className="text-primary">username</span>
                        <span className="text-foreground">:</span>
                        <span className="text-foreground ml-2">{`{`}</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">type</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-2 ml-2">String</span>
                        <span className="text-foreground">,</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">required</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-4 ml-2">true</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-foreground">{`},`}</span>
                      </div>

                      <div className="pl-4">
                        <span className="text-primary">skillsToTeach</span>
                        <span className="text-foreground">:</span>
                        <span className="text-foreground ml-2">[{`{`}</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">name</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-2 ml-2">String</span>
                        <span className="text-foreground">,</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">level</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-2 ml-2">"Beginner"</span>
                        <span className="text-foreground"> | </span>
                        <span className="text-chart-2">"Expert"</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-foreground">{`}],`}</span>
                      </div>

                      <div className="pl-4">
                        <span className="text-primary">bookings</span>
                        <span className="text-foreground">:</span>
                        <span className="text-foreground ml-2">[{`{`}</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">studentId</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-2 ml-2">ObjectId</span>
                        <span className="text-foreground">,</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">date</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-2 ml-2">Date</span>
                        <span className="text-foreground">,</span>
                      </div>
                      <div className="pl-8">
                        <span className="text-primary">status</span>
                        <span className="text-foreground">:</span>
                        <span className="text-chart-2 ml-2">"Confirmed"</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-foreground">{`}]`}</span>
                      </div>

                      <div className="flex">
                        <span className="text-foreground">{`});`}</span>
                      </div>
                      
                      <div className="mt-6 flex">
                        <span className="text-chart-4 mr-2">module</span>
                        <span className="text-foreground">.</span>
                        <span className="text-primary">exports</span>
                        <span className="text-foreground mx-2">=</span>
                        <span className="text-chart-2">mongoose.model</span>
                        <span className="text-foreground">(</span>
                        <span className="text-chart-3">'User'</span>
                        <span className="text-foreground">,</span>
                        <span className="text-chart-3 ml-2">UserSchema</span>
                        <span className="text-foreground">);</span>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </div>
            </div>
          </div>

          {}
          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <Code className="size-4" />
                <span>Architecture Breakdown</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Built on the <span className="text-primary">MERN Stack</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We chose a modern, JavaScript-based architecture to ensure scalability and a seamless developer experience. Here is how each component powers the Student Skill Exchange platform.
              </p>
            </div>

            <div className="grid gap-4">
              {stackItems.map((item, i) => (
                <div 
                  key={item.id} 
                  data-index={i}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card/50 p-4 transition-all hover:bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 p-3 rounded-lg bg-background border border-border group-hover:border-primary/20 group-hover:bg-primary/5 transition-colors">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-foreground flex items-center gap-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
                <Link to="/RegisterPage">
                  Start Building Your Profile
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}