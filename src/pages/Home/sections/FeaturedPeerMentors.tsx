"use client";
 
import React from "react";
import { Star, ArrowRight, User, BookOpen, MessageSquare } from "lucide-react";
import { Link } from "@/components/common/Link";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
 
const mentors = [
  {
    id: 1,
    name: "Alex Johnson",
    skill: "Full Stack Dev",
    rating: 4.9,
    reviews: 124,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_alex.png",
    bio: "CS Senior helping with React & Node.js projects.",
  },
  {
    id: 2,
    name: "Sarah Chen",
    skill: "Calculus II",
    rating: 5.0,
    reviews: 89,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_sarah.png",
    bio: "Math major making integrals easy to understand.",
  },
  {
    id: 3,
    name: "Marcus Davis",
    skill: "UI/UX Design",
    rating: 4.8,
    reviews: 215,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_marcus.png",
    bio: "Design portfolio reviews and Figma mastery.",
  },
  {
    id: 4,
    name: "Emily Zhang",
    skill: "Data Science",
    rating: 4.9,
    reviews: 156,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_emily.png",
    bio: "Python, Pandas, and Machine Learning basics.",
  },
  {
    id: 5,
    name: "James Wilson",
    skill: "Essay Writing",
    rating: 4.7,
    reviews: 92,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_james.png",
    bio: "English Lit major helping with thesis structure.",
  },
  {
    id: 6,
    name: "Priya Patel",
    skill: "Organic Chem",
    rating: 5.0,
    reviews: 178,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_priya.png",
    bio: "Pre-med student simplifying reaction mechanisms.",
  },
  {
    id: 7,
    name: "David Kim",
    skill: "Guitar Basics",
    rating: 4.8,
    reviews: 64,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_david.png",
    bio: "Music student teaching chords and theory.",
  },
  {
    id: 8,
    name: "Olivia Brown",
    skill: "Public Speaking",
    rating: 4.9,
    reviews: 134,
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/student_mentor_olivia.png",
    bio: "Debate team captain helping with presentations.",
  },
];
 
export default function FeaturedPeerMentors() {
  return (
    <section
      id="featured-peer-mentors"
      className="relative w-full py-24 overflow-hidden bg-background"
    >
      {}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-y-1/2 pointer-events-none" />
 
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary bg-primary/5">
              Top Rated Mentors
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Learn from the Best Peers on Campus
            </h2>
            <p className="text-lg text-muted-foreground">
              Connect with high-achieving students ready to share their expertise. 
              From coding to calculus, find the perfect mentor to boost your skills.
            </p>
          </div>
          <Link to="/SkillDirectoryPage">
            <Button variant="ghost" className="group text-primary hover:text-primary/80 hover:bg-primary/10">
              View All Mentors
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, i) => (
            <div key={mentor.id} data-index={i} className="group h-full">
              <Card className="h-full overflow-hidden border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                {}
                <div className="relative w-full overflow-hidden">
                  <AspectRatio ratio={4 / 3}>
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </AspectRatio>
                  
                  {}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <Link to={`/mentor/${mentor.id}`}>
                      <Button 
                        variant="secondary" 
                        className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 font-semibold shadow-xl"
                      >
                        Quick View
                      </Button>
                    </Link>
                  </div>
 
                  {}
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-background/90 text-foreground backdrop-blur-md shadow-sm border-none font-semibold">
                      {mentor.skill}
                    </Badge>
                  </div>
                </div>
 
                {}
                <CardContent className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-foreground leading-tight group-hover:text-primary transition-colors">
                        {mentor.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                        {mentor.bio}
                      </p>
                    </div>
                  </div>
 
                  <div className="flex items-center justify-between pt-2 border-t border-border/40">
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-medium text-foreground">{mentor.rating}</span>
                      <span className="text-xs text-muted-foreground">({mentor.reviews})</span>
                    </div>
                    <div className="flex gap-2">
                       <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary" aria-label="Message">
                          <MessageSquare className="h-4 w-4" />
                       </Button>
                       <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary" aria-label="View Profile">
                          <User className="h-4 w-4" />
                       </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-6">
                Don't see the skill you need? 
                <Link to="/SkillDirectoryPage" className="text-primary hover:underline ml-1 font-medium">
                    Browse the full directory
                </Link>
            </p>
        </div>
      </div>
    </section>
  );
}
