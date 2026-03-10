"use client";
 
import React, { useRef, useState, useEffect } from "react";
import { Quote, CircleCheck } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";
 
const testimonials = [
  {
    id: 1,
    author: "Jane D.",
    role: "Student Developer",
    quote: "SkillSwap helped me learn new coding skills from my peers in a flexible way! The peer-to-peer approach made complex topics so much easier to grasp.",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_developer_jane.png",
    verified: true,
  },
  {
    id: 2,
    author: "Carlos M.",
    role: "Student Mentor",
    quote: "A great platform to showcase my skills and connect with students who need help. It's incredibly rewarding to see others grow.",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_carlos.png",
    verified: true,
  },
  {
    id: 3,
    author: "Sarah Jenkins",
    role: "Graphic Design Major",
    quote: "I found a tutor for advanced Photoshop techniques within minutes. The booking system is seamless and the community is so supportive.",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/graphic_design_sarah.png",
    verified: true,
  },
  {
    id: 4,
    author: "Michael Chen",
    role: "Computer Science Student",
    quote: "The best way to trade knowledge. I taught Python and learned Spanish in return. It's a true exchange of value.",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/cs_student_michael.png",
    verified: true,
  },
  {
    id: 5,
    author: "Emily R.",
    role: "Marketing Specialist",
    quote: "Networking here is fantastic. I've met so many talented individuals who are passionate about what they do.",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/marketing_emily.png",
    verified: true,
  },
  {
    id: 6,
    author: "David Kim",
    role: "Data Science Enthusiast",
    quote: "Finally, a platform that understands student schedules. The flexibility is unmatched.",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/data_science_david.png",
    verified: true,
  },
];
 
export default function SuccessStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);
 
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setOpacity(1);
  };
 
  const handleMouseLeave = () => {
    setOpacity(0);
  };
 
  return (
    <section
      id="success-stories"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-24 overflow-hidden bg-background text-foreground"
    >
      {}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out"
        style={{
          opacity: opacity,
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, var(--primary) 0%, transparent 40%)`,
          filter: "blur(40px)",
          zIndex: 0,
        }}
      />
      
      {}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
 
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-sm border-primary/20 bg-primary/5 text-primary">
            Community Impact
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground">
            See how students across the campus are transforming their skills and building lasting connections through SkillSwap.
          </p>
        </div>
 
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map((testimonial, i) => (
            <div key={testimonial.id} className="break-inside-avoid" data-index={i}>
              <Card className="h-full bg-card/60 backdrop-blur-md border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group overflow-hidden">
                <CardHeader className="flex flex-row items-start gap-4 pb-2">
                  <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                    <AvatarImage src={testimonial.image} alt={testimonial.author} />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {testimonial.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{testimonial.author}</span>
                      {testimonial.verified && (
                        <Badge variant="secondary" className="h-5 px-1.5 text-[10px] gap-0.5 font-normal bg-primary/10 text-primary hover:bg-primary/20 border-0">
                          <CircleCheck className="h-3 w-3" /> Verified
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{testimonial.role}</span>
                  </div>
                </CardHeader>
                <CardContent className="relative pt-4">
                  <Quote className="absolute top-0 left-4 h-8 w-8 text-primary/10 -translate-y-1/2 rotate-180" />
                  <p className="font-serif italic text-xl leading-relaxed text-foreground/90 pl-2">
                    "{testimonial.quote}"
                  </p>
                </CardContent>
                <CardFooter className="pt-2 pb-6">
                  <div className="w-full h-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-transparent rounded-full opacity-50" />
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}