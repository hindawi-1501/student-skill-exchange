"use client";
 
import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  Star, 
  Funnel, 
  Search, 
  X, 
  Check,
  GraduationCap,
  Code,
  Palette,
  Briefcase,
  FlaskConical
} from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardHeader, 
  CardContent, 
  CardFooter, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { 
  Avatar, 
  AvatarImage, 
  AvatarFallback 
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
 
 
const CATEGORIES = [
  { id: "all", label: "All Skills", icon: GraduationCap },
  { id: "development", label: "Development", icon: Code },
  { id: "design", label: "Design", icon: Palette },
  { id: "business", label: "Business", icon: Briefcase },
  { id: "science", label: "Science", icon: FlaskConical },
];
 
const MENTORS = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "CS Senior",
    rating: 4.9,
    reviews: 124,
    category: "development",
    skills: ["React", "Node.js", "TypeScript"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_alex.png",
    phone: "+15550001111",
    email: "alex.j@skillswap.com",
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "Design Major",
    rating: 4.8,
    reviews: 89,
    category: "design",
    skills: ["Figma", "UI/UX", "Prototyping"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_sarah.png",
    phone: "+15550002222",
    email: "sarah.c@skillswap.com",
  },
  {
    id: 3,
    name: "Michael Ross",
    role: "MBA Student",
    rating: 4.5,
    reviews: 56,
    category: "business",
    skills: ["Marketing", "Public Speaking", "Strategy"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_michael.png",
    phone: "+15550003333",
    email: "michael.r@skillswap.com",
  },
  {
    id: 4,
    name: "Emily Davis",
    role: "Physics PhD",
    rating: 5.0,
    reviews: 42,
    category: "science",
    skills: ["Quantum Mechanics", "Calculus", "Data Analysis"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_emily.png",
    phone: "+15550004444",
    email: "emily.d@skillswap.com",
  },
  {
    id: 5,
    name: "David Kim",
    role: "Full Stack Dev",
    rating: 4.7,
    reviews: 210,
    category: "development",
    skills: ["Python", "Django", "AWS"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_david.png",
    phone: "+15550005555",
    email: "david.k@skillswap.com",
  },
  {
    id: 6,
    name: "Jessica Lee",
    role: "Graphic Designer",
    rating: 4.6,
    reviews: 78,
    category: "design",
    skills: ["Adobe Suite", "Illustration", "Branding"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_jessica.png",
    phone: "+15550006666",
    email: "jessica.l@skillswap.com",
  },
  {
    id: 7,
    name: "Ryan Park",
    role: "Economics Major",
    rating: 4.2,
    reviews: 34,
    category: "business",
    skills: ["Finance", "Accounting", "Excel"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_ryan.png",
    phone: "+15550007777",
    email: "ryan.p@skillswap.com",
  },
  {
    id: 8,
    name: "Sophia Martinez",
    role: "Bio-Chem Student",
    rating: 4.8,
    reviews: 95,
    category: "science",
    skills: ["Organic Chemistry", "Lab Safety", "Biology"],
    avatar: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/avatar_student_sophia.png",
    phone: "+15550008888",
    email: "sophia.m@skillswap.com",
  },
];
 
export default function AvailableMentors() {
  const { ref, isVisible } = useRevealOnScroll();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minRating, setMinRating] = useState(0);
 
  
  const filteredMentors = MENTORS.filter((mentor) => {
    const matchCategory = selectedCategory === "all" || mentor.category === selectedCategory;
    const matchRating = mentor.rating >= minRating;
    return matchCategory && matchRating;
  });
 
  
  const FilterContent = () => (
    <div className="space-y-8">
      {}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Categories
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat, i) => (
            <div key={cat.id} data-index={i}>
              <Button
                variant={selectedCategory === cat.id ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  selectedCategory === cat.id 
                    ? "bg-primary/10 text-primary hover:bg-primary/20" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <cat.icon className="size-4" />
                {cat.label}
                {selectedCategory === cat.id && <Check className="ml-auto size-4" />}
              </Button>
            </div>
          ))}
        </div>
      </div>
 
      {}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Minimum Rating
        </h3>
        <div className="space-y-2">
          {[4.5, 4.0, 3.0, 0].map((rating, i) => (
            <div key={rating} data-index={i}>
              <Button
                variant={minRating === rating ? "secondary" : "ghost"}
                className={`w-full justify-start gap-3 ${
                  minRating === rating 
                    ? "bg-primary/10 text-primary hover:bg-primary/20" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setMinRating(rating)}
              >
                <div className="flex items-center gap-1">
                  <Star className={`size-4 ${rating > 0 ? "fill-current" : ""}`} />
                  <span>{rating === 0 ? "Any Rating" : `${rating}+ Stars`}</span>
                </div>
                {minRating === rating && <Check className="ml-auto size-4" />}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
 
  return (
    <section 
      id="available-mentors" 
      ref={ref}
      className={`bg-background py-20 transition-opacity duration-700 ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      <div className="container mx-auto px-4">
        {}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Find Your Perfect Mentor
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Connect with top-rated students ready to share their expertise. 
              Browse by skill, rating, or category.
            </p>
          </div>
          
          {}
          <div className="w-full md:hidden">
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline" className="w-full gap-2">
                  <Funnel className="size-4" />
                  Filters & Sort
                </Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Funnel Mentors</DrawerTitle>
                  <DrawerDescription>
                    Narrow down your search by category and rating.
                  </DrawerDescription>
                </DrawerHeader>
                <div className="p-4">
                  <FilterContent />
                </div>
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button>Show {filteredMentors.length} Mentors</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
 
        <div className="flex flex-col gap-8 lg:flex-row">
          {}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 rounded-xl border border-border bg-card/50 p-6 backdrop-blur-sm">
              <FilterContent />
            </div>
          </aside>
 
          {}
          <div className="flex-1">
            {filteredMentors.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {filteredMentors.map((mentor, i) => (
                  <Card 
                    key={mentor.id} 
                    data-index={i}
                    className="group overflow-hidden border-border/50 bg-card/50 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                  >
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                      <Avatar className="size-12 border-2 border-background shadow-sm">
                        <AvatarImage src={mentor.avatar} alt={mentor.name} />
                        <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base font-semibold">
                            {mentor.name}
                          </CardTitle>
                          <div className="flex items-center gap-1 rounded-full bg-yellow-500/10 px-2 py-0.5 text-xs font-medium text-yellow-600 dark:text-yellow-400">
                            <Star className="size-3 fill-current" />
                            {mentor.rating}
                          </div>
                        </div>
                        <CardDescription className="text-xs">
                          {mentor.role}
                        </CardDescription>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4 pb-4">
                      <div className="flex flex-wrap gap-2">
                        {mentor.skills.map((skill, idx) => (
                          <Badge 
                            key={idx} 
                            data-index={idx}
                            variant="secondary" 
                            className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
 
                    <CardFooter className="grid grid-cols-[auto_1fr] gap-3 pt-0">
                      <Button 
                        asChild
                        size="icon"
                        className="relative size-10 overflow-hidden rounded-full bg-chart-2 text-white shadow-md transition-transform hover:bg-chart-2/90 active:scale-95"
                      >
                        <Link to={`tel:${mentor.phone}`} aria-label={`Call ${mentor.name}`}>
                          <Phone className="size-4" />
                          <span className="absolute inset-0 animate-ping rounded-full bg-white opacity-20 duration-1000" />
                        </Link>
                      </Button>
                      
                      <Button 
                        asChild
                        variant="outline" 
                        className="w-full gap-2 border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 hover:text-primary"
                      >
                        <Link to={`mailto:${mentor.email}`}>
                          <Mail className="size-4" />
                          Email Mentor
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/30 p-8 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-muted">
                  <Search className="size-8 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">No mentors found</h3>
                <p className="mt-2 text-muted-foreground">
                  Try adjusting your filters to see more results.
                </p>
                <Button 
                  variant="link" 
                  onClick={() => { setSelectedCategory("all"); setMinRating(0); }}
                  className="mt-4"
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}