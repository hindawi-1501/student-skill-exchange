import React from "react";
import { Search, MapPin, Briefcase, GraduationCap, Loader, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormProvider, useWvcForm } from "@/integrations/forms/FormProvider";
import { Controller } from "react-hook-form";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
 
const DOMAIN_OPTIONS = [
  "Software Development",
  "Graphic Design",
  "Digital Marketing",
  "Data Analytics",
  "Foreign Languages",
  "Creative Writing",
];
 
function SearchForm() {
  const { control, isSubmitting, handleSubmit } = useWvcForm();
 
  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto"
    >
      <div data-section-id="35975" className="flex flex-col lg:flex-row items-stretch lg:items-center bg-card/40 dark:bg-card/50 backdrop-blur-2xl border border-white/10 dark:border-white/5 shadow-2xl rounded-2xl p-2 gap-2 lg:gap-0">
        {}
        <div className="flex-1 relative group px-2 lg:border-r border-border/50 dark:border-border/20">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Search className="size-5" />
          </div>
          <Controller
            control={control}
            name="keyword"
            render={({ field, fieldState: { error } }) => (
              <div className="w-full">
                <Input
                  {...field}
                  placeholder="What do you want to learn?"
                  className="pl-12 border-0 shadow-none bg-transparent focus-visible:ring-0 h-14 text-base placeholder:text-muted-foreground/50"
                />
                {error && (
                  <span className="absolute -bottom-3 left-4 text-[10px] text-destructive font-medium">
                    {error.message}
                  </span>
                )}
              </div>
            )}
          />
        </div>
 
        {}
        <div className="flex-1 relative group px-2 lg:border-r border-border/50 dark:border-border/20">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground z-10">
            <Briefcase className="size-5" />
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10">
            <ChevronDown className="size-4 opacity-50" />
          </div>
          <Controller
            control={control}
            name="domain"
            render={({ field }) => (
              <div className="w-full relative">
                <select
                  {...field}
                  className="w-full pl-12 pr-10 h-14 bg-transparent border-0 outline-none text-base text-foreground appearance-none cursor-pointer focus:ring-0"
                >
                  <option value="" disabled>Select Category</option>
                  {DOMAIN_OPTIONS.map((option, i) => (
                    <option key={option} value={option} data-index={i} className="bg-card text-foreground">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            )}
          />
        </div>
 
        {}
        <div className="flex-1 relative group px-2 lg:border-r border-border/50 dark:border-border/20">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            <MapPin className="size-5" />
          </div>
          <Controller
            control={control}
            name="location"
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Campus or Online"
                className="pl-12 border-0 shadow-none bg-transparent focus-visible:ring-0 h-14 text-base placeholder:text-muted-foreground/50"
              />
            )}
          />
        </div>
 
        {}
        <div className="w-full lg:w-48 relative group px-2">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
            <GraduationCap className="size-5" />
          </div>
          <Controller
            control={control}
            name="graduation_year"
            render={({ field, fieldState: { error } }) => (
              <div className="w-full">
                <Input
                  {...field}
                  type="number"
                  placeholder="Grad Year"
                  className="pl-12 border-0 shadow-none bg-transparent focus-visible:ring-0 h-14 text-base placeholder:text-muted-foreground/50"
                />
                {error && (
                  <span className="absolute -bottom-3 left-4 text-[10px] text-destructive font-medium">
                    {error.message}
                  </span>
                )}
              </div>
            )}
          />
        </div>
 
        {}
        <div className="p-1">
          <Button 
            type="submit" 
            size="lg" 
            disabled={isSubmitting}
            className="w-full lg:w-auto h-14 px-8 rounded-xl bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground font-bold text-lg shadow-[0_0_20px_-5px_rgba(186,100,42,0.4)] transition-all duration-300"
          >
            {isSubmitting ? (
              <>
                <Loader className="mr-2 size-5 animate-spin" />
                Finding...
              </>
            ) : (
              "Search"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}
 
export default function FindYourFuture() {
  const { ref, isVisible } = useRevealOnScroll();
 
  return (
    <section 
      id="find-your-next-teacher" 
      className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-background py-32"
    >
      {}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-[30%] -translate-y-[60%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '15s', animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url(https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/noise.png)] opacity-[0.02] mix-blend-overlay" />
      </div>
 
      <div 
        ref={ref}
        className={`relative container mx-auto px-4 z-10 transition-all duration-1000 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-6xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tighter mb-6 leading-[1.05]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient">
              What do you want to learn today?
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium tracking-tight">
            Connect with peer mentors on campus. Swap skills, build your network, and grow your portfolio together.
          </p>
        </div>
 
        <FormProvider
          formId="search_form_home"
          sectionName="hero-search"
          defaultValues={{
            keyword: "",
            domain: "",
            location: "",
            graduation_year: ""
          }}
          validationRules={{
            keyword: { required: "Subject is required" },
            graduation_year: { 
              min: { value: 2023, message: "Min 2023" },
              max: { value: 2030, message: "Max 2030" }
            }
          }}
          submitText="Search"
          successMessage="Finding mentors..."
        >
          <SearchForm />
        </FormProvider>
 
        {}
        <div className="mt-16 flex justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
           {}
        </div>
      </div>
    </section>
  );
}