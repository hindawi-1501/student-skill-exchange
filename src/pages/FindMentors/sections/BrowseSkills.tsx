import React, { useState, useMemo } from "react";
import { 
  Search, 
  Star, 
  Phone, 
  User, 
  Clock, 
  Calendar, 
  Funnel, 
  GraduationCap, 
  MapPin, 
  ChevronRight 
} from "lucide-react";
import { Link } from "@/components/common/Link";
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
} from "@/components/ui/sheet";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";


const SKILLS = ["All", "JavaScript", "Python", "Design", "Marketing", "Physics", "Math"];

const STUDENTS = [
  {
    id: 1,
    name: "Alex Chen",
    skill: "JavaScript",
    rating: 4.9,
    reviews: 124,
    phone: "+15550101",
    bio: "Senior CS student specializing in React and Node.js. I love helping beginners understand the core concepts of web development through practical examples.",
    hourlyRate: "$25/hr",
    availability: "Mon-Wed, 4PM - 8PM",
    location: "Campus Library / Online",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574259/img/student_alex_chen.png",
    level: "Advanced"
  },
  {
    id: 2,
    name: "Sarah Miller",
    skill: "Design",
    rating: 4.8,
    reviews: 89,
    phone: "+15550102",
    bio: "Graphic Design major with a passion for UI/UX. I can teach you Figma, Adobe XD, and the principles of accessible design.",
    hourlyRate: "$30/hr",
    availability: "Tue-Thu, 10AM - 2PM",
    location: "Design Studio",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574259/img/student_sarah_miller.png",
    level: "Intermediate"
  },
  {
    id: 3,
    name: "James Wilson",
    skill: "Python",
    rating: 4.7,
    reviews: 56,
    phone: "+15550103",
    bio: "Data Science enthusiast. I can help you with Python scripting, Pandas, and basic machine learning concepts.",
    hourlyRate: "$20/hr",
    availability: "Weekends, 1PM - 5PM",
    location: "Online Only",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574259/img/student_james_wilson.png",
    level: "Beginner Friendly"
  },
  {
    id: 4,
    name: "Emily Davis",
    skill: "Marketing",
    rating: 5.0,
    reviews: 42,
    phone: "+15550104",
    bio: "Business major focusing on Digital Marketing. Learn how to set up social media campaigns and analyze engagement metrics.",
    hourlyRate: "$22/hr",
    availability: "Fri, 9AM - 5PM",
    location: "Student Center",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574259/img/student_emily_davis.png",
    level: "Expert"
  },
  {
    id: 5,
    name: "Michael Brown",
    skill: "Physics",
    rating: 4.6,
    reviews: 34,
    phone: "+15550105",
    bio: "Physics PhD candidate. I can tutor in Mechanics, Electromagnetism, and Quantum Physics for undergraduates.",
    hourlyRate: "$35/hr",
    availability: "Mon/Wed/Fri, 6PM - 9PM",
    location: "Science Hall",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574259/img/student_michael_brown.png",
    level: "Advanced"
  },
  {
    id: 6,
    name: "Linda Garcia",
    skill: "Math",
    rating: 4.9,
    reviews: 98,
    phone: "+15550106",
    bio: "Math major who loves Calculus and Linear Algebra. I make complex equations simple and easy to understand.",
    hourlyRate: "$28/hr",
    availability: "Tue/Thu, 3PM - 7PM",
    location: "Campus Library",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574259/img/student_linda_garcia.png",
    level: "Intermediate"
  }
];

export default function BrowseSkills() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("All");
  const { ref, isVisible } = useRevealOnScroll();

  const filteredStudents = useMemo(() => {
    return STUDENTS.filter((student) => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            student.skill.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSkill = selectedSkill === "All" || student.skill === selectedSkill;
      return matchesSearch && matchesSkill;
    });
  }, [searchQuery, selectedSkill]);

  return (
    <section 
      id="browse-skills" 
      className="bg-background min-h-screen py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div 
        ref={ref}
        className={`max-w-7xl mx-auto relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        {}
        <div className="flex flex-col items-center text-center mb-12 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Find Your <span className="text-primary">Mentor</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Connect with talented students ready to share their knowledge. 
            Browse profiles, check ratings, and start learning today.
          </p>

          {}
          <div className="w-full max-w-4xl space-y-6 mt-8">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              </div>
              <Input 
                type="text"
                placeholder="Search by name or skill (e.g., 'React', 'Alex')..."
                className="pl-12 h-14 text-lg bg-card/50 backdrop-blur-sm border-border focus-visible:ring-primary/50 rounded-xl shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <ToggleGroup 
                type="single" 
                value={selectedSkill} 
                onValueChange={(value) => value && setSelectedSkill(value)}
                className="flex-wrap justify-center gap-2"
              >
                {SKILLS.map((skill, i) => (
                  <ToggleGroupItem 
                    key={skill} 
                    value={skill}
                    data-index={i}
                    className="rounded-full px-6 py-2 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground border border-border hover:bg-accent hover:text-accent-foreground transition-all"
                  >
                    {skill}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student, i) => (
              <Sheet key={student.id}>
                <SheetTrigger asChild>
                  <div 
                    data-index={i}
                    className="group cursor-pointer h-full"
                  >
                    <Card className="h-full border-border bg-card/80 backdrop-blur-md hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 flex flex-col overflow-hidden">
                      <div className="relative h-32 bg-gradient-to-br from-primary/10 to-secondary/30">
                        <div className="absolute -bottom-10 left-6">
                          <div className="h-20 w-20 rounded-2xl border-4 border-card overflow-hidden bg-muted shadow-md">
                            <img 
                              src={student.image} 
                              alt={student.name} 
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-border/50">
                          <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                          <span className="text-sm font-semibold">{student.rating}</span>
                          <span className="text-xs text-muted-foreground">({student.reviews})</span>
                        </div>
                      </div>

                      <CardHeader className="pt-12 pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-xl font-bold">{student.name}</CardTitle>
                            <CardDescription className="flex items-center gap-1 mt-1 text-primary font-medium">
                              <GraduationCap className="h-3.5 w-3.5" />
                              {student.skill}
                            </CardDescription>
                          </div>
                          <div className="text-right">
                            <span className="block text-lg font-bold text-foreground">{student.hourlyRate}</span>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="flex-grow">
                        <p className="text-muted-foreground text-sm line-clamp-3 leading-relaxed">
                          {student.bio}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground border border-border/50">
                            {student.level}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground border border-border/50">
                            {student.location}
                          </span>
                        </div>
                      </CardContent>

                      <CardFooter className="pt-4 border-t border-border/50 flex gap-3">
                        <Button 
                          asChild 
                          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md"
                        >
                          <Link 
                            to={`tel:${student.phone}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Phone className="mr-2 h-4 w-4" />
                            Call Now
                          </Link>
                        </Button>
                        <Button variant="outline" className="px-3 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                          <ChevronRight className="h-4 w-4" />
                          <span className="sr-only">View Profile</span>
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </SheetTrigger>

                <SheetContent className="w-full sm:max-w-md overflow-y-auto border-l border-border bg-card/95 backdrop-blur-xl p-0">
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/40 to-background">
                    <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-card to-transparent" />
                    <div className="absolute -bottom-12 left-8">
                      <div className="h-32 w-32 rounded-3xl border-4 border-card overflow-hidden shadow-xl bg-muted">
                        <img 
                          src={student.image} 
                          alt={student.name} 
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-16 px-8 pb-8 space-y-8">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-3xl font-bold text-foreground">{student.name}</h3>
                          <p className="text-primary font-medium text-lg flex items-center gap-2 mt-1">
                            <GraduationCap className="h-5 w-5" />
                            {student.skill} Tutor
                          </p>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="flex items-center gap-1 bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span className="font-bold text-foreground">{student.rating}</span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1">{student.reviews} reviews</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">About</h4>
                      <p className="text-foreground leading-relaxed">
                        {student.bio}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <Clock className="h-4 w-4" />
                          <span>Rate</span>
                        </div>
                        <p className="font-semibold text-lg">{student.hourlyRate}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-secondary/30 border border-border/50 space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                          <User className="h-4 w-4" />
                          <span>Level</span>
                        </div>
                        <p className="font-semibold text-lg">{student.level}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Availability & Location</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-foreground">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <Calendar className="h-4 w-4" />
                          </div>
                          <span>{student.availability}</span>
                        </div>
                        <div className="flex items-center gap-3 text-foreground">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <MapPin className="h-4 w-4" />
                          </div>
                          <span>{student.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                      <Button asChild className="w-full h-12 text-lg shadow-lg shadow-primary/20">
                        <Link to={`tel:${student.phone}`}>
                          <Phone className="mr-2 h-5 w-5" />
                          Call {student.name.split(' ')[0]} Now
                        </Link>
                      </Button>
                      <p className="text-center text-xs text-muted-foreground mt-4">
                        By calling, you agree to our community guidelines and safety policies.
                      </p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Funnel className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">No mentors found</h3>
              <p className="text-muted-foreground mt-2">
                Try adjusting your search or filter to find what you're looking for.
              </p>
              <Button 
                variant="link" 
                onClick={() => { setSearchQuery(""); setSelectedSkill("All"); }}
                className="mt-4 text-primary"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}