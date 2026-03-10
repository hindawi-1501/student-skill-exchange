"use client";
 
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { 
  User, 
  BookOpen, 
  Phone, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Loader, 
  ShieldCheck,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { FormProvider, useWvcForm } from "@/integrations/forms/FormProvider";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
 
 
 
const STEPS = [
  {
    id: 1,
    title: "Account",
    description: "Create your secure profile",
    icon: User,
    fields: ["full_name", "email", "password", "confirm_password"],
  },
  {
    id: 2,
    title: "Expertise",
    description: "Share your skills & bio",
    icon: BookOpen,
    fields: ["skills", "bio"],
  },
  {
    id: 3,
    title: "Contact",
    description: "Verify your phone number",
    icon: Phone,
    fields: ["phone"],
  },
];
 
const SKILL_OPTIONS = [
  "Web Development",
  "Data Science",
  "Graphic Design",
  "Digital Marketing",
  "Mobile App Development",
  "UI/UX Design",
  "Cybersecurity",
  "Other",
];
 
 
 
export default function StartYourJourney() {
  const { ref, isVisible } = useRevealOnScroll();
  const [currentStep, setCurrentStep] = useState(1);
 
  
  const progress = ((currentStep - 1) / (STEPS.length - 1)) * 100;
 
  return (
    <section
      id="start-your-journey"
      ref={ref}
      className={`relative min-h-screen w-full overflow-hidden bg-background transition-opacity duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex min-h-screen flex-col lg:flex-row">
        {}
        <div className="relative flex w-full flex-col justify-between bg-sidebar px-6 py-12 lg:w-[40%] lg:px-12 lg:py-16">
          {}
          <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary blur-3xl" />
            <div className="absolute top-1/2 right-0 h-64 w-64 rounded-full bg-secondary blur-3xl" />
          </div>
 
          <div className="relative z-10">
            {}
            <div className="mb-12 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-sidebar-foreground">
                SkillSwap
              </span>
            </div>
 
            {}
            <div className="mb-12">
              <h1 className="mb-4 text-4xl font-bold leading-tight text-sidebar-foreground lg:text-5xl">
                Start Your <br />
                <span className="text-primary">Learning Journey</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Join a community of students teaching students. Share your knowledge, learn new skills, and grow together.
              </p>
            </div>
 
            {}
            <div className="hidden space-y-8 lg:block">
              {STEPS.map((step) => {
                const isActive = step.id === currentStep;
                const isCompleted = step.id < currentStep;
 
                return (
                  <div
                    key={step.id}
                    className={`flex items-center gap-4 transition-all duration-300 ${
                      isActive ? "translate-x-4" : ""
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition-colors ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                          : isCompleted
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-sidebar-border bg-sidebar-accent text-muted-foreground"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-6 w-6" />
                      ) : (
                        <step.icon className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-sm font-semibold uppercase tracking-wider ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        Step 0{step.id}
                      </p>
                      <p
                        className={`text-lg font-medium ${
                          isActive
                            ? "text-sidebar-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
 
          {}
          <div className="relative z-10 mt-12 lg:mt-0">
            <div className="flex items-center gap-3 rounded-xl bg-sidebar-accent/50 p-4 backdrop-blur-sm border border-sidebar-border">
              <ShieldCheck className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-medium text-sidebar-foreground">
                  Secure Registration
                </p>
                <p className="text-xs text-muted-foreground">
                  Your data is encrypted and safe with us.
                </p>
              </div>
            </div>
          </div>
        </div>
 
        {}
        <div className="flex w-full flex-col justify-center bg-background px-6 py-12 lg:w-[60%] lg:px-16 lg:py-16">
          {}
          <div className="mb-8 lg:hidden">
            <div className="mb-2 flex justify-between text-sm font-medium text-muted-foreground">
              <span>Step {currentStep} of {STEPS.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
 
          <div className="mx-auto w-full max-w-xl">
            <FormProvider
              formId="start_journey_form_register"
              sectionName="start-your-journey"
              defaultValues={{
                full_name: "",
                email: "",
                password: "",
                confirm_password: "",
                skills: [],
                bio: "",
                phone: "",
              }}
              validationRules={{
                full_name: { required: true },
                email: { required: true, pattern: "email" },
                password: { 
                  required: true, 
                  minLength: 8,
                  pattern: "^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d).+$"
                },
                confirm_password: { required: true },
                skills: { required: true },
                bio: { maxLength: 300 },
                phone: { required: true, pattern: "phone" },
              }}
              submitText="Create Account"
              successMessage="Welcome to SkillSwap! Your account has been created successfully."
            >
              <RegistrationForm 
                currentStep={currentStep} 
                setCurrentStep={setCurrentStep} 
              />
            </FormProvider>
 
            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-primary hover:underline underline-offset-4"
                >
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
 
 
function RegistrationForm({ 
  currentStep, 
  setCurrentStep 
}: { 
  currentStep: number; 
  setCurrentStep: (step: number) => void; 
}) {
  const { 
    isSubmitting, 
    isSubmitted, 
    submitError, 
    successMessage, 
    handleSubmit,
    control 
  } = useWvcForm();
  
  const { trigger, watch } = useFormContext();
 
  
  const password = watch("password");
 
  const handleNext = async () => {
    const fields = STEPS[currentStep - 1].fields;
    const isValid = await trigger(fields);
    
    if (isValid) {
      setCurrentStep(Math.min(currentStep + 1, STEPS.length));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
 
  const handleBack = () => {
    setCurrentStep(Math.max(currentStep - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
 
  if (isSubmitted && !submitError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-green-200 bg-green-50 p-12 text-center dark:border-green-900/50 dark:bg-green-900/20">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400">
          <Check className="h-10 w-10" />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-green-900 dark:text-green-100">Success!</h3>
        <p className="mb-8 text-green-800 dark:text-green-200">{successMessage}</p>
        <Button asChild className="w-full sm:w-auto">
          <Link to="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    );
  }
 
  return (
    <Form onSubmit={handleSubmit} className="space-y-8">
      {}
      {currentStep === 1 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">Account Details</h2>
            <p className="text-muted-foreground">Let's get you set up with a secure account.</p>
          </div>
 
          <FormField
            control={control}
            name="full_name"
            rules={{ required: "Full name is required" }}
            render={({ field }) => (
              <FloatingLabelInput
                field={field}
                label="Full Name"
                placeholder="Jane Doe"
              />
            )}
          />
 
          <FormField
            control={control}
            name="email"
            rules={{ 
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address"
              }
            }}
            render={({ field }) => (
              <FloatingLabelInput
                field={field}
                label="Email Address"
                type="email"
                placeholder="jane@example.com"
              />
            )}
          />
 
          <div className="grid gap-6 md:grid-cols-2">
            <FormField
              control={control}
              name="password"
              rules={{ 
                required: "Password is required",
                minLength: { value: 8, message: "Must be at least 8 characters" },
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/,
                  message: "Must contain uppercase, lowercase, and number"
                }
              }}
              render={({ field }) => (
                <FloatingLabelInput
                  field={field}
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                />
              )}
            />
 
            <FormField
              control={control}
              name="confirm_password"
              rules={{ 
                required: "Please confirm your password",
                validate: (val) => val === password || "Passwords do not match"
              }}
              render={({ field }) => (
                <FloatingLabelInput
                  field={field}
                  label="Confirm Password"
                  type="password"
                  placeholder="••••••••"
                />
              )}
            />
          </div>
        </div>
      )}
 
      {}
      {currentStep === 2 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">Your Expertise</h2>
            <p className="text-muted-foreground">Tell us what you can teach others.</p>
          </div>
 
          <FormField
            control={control}
            name="skills"
            rules={{ required: "Please select at least one skill" }}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base font-semibold">Skills You Can Teach</FormLabel>
                <FormDescription className="mb-3">
                  Select all skills you feel comfortable teaching to peers.
                </FormDescription>
                <FormControl>
                  <div className="flex flex-wrap gap-2">
                    {SKILL_OPTIONS.map((skill) => {
                      const isSelected = field.value?.includes(skill);
                      return (
                        <Button
                          key={skill}
                          type="button"
                          variant={isSelected ? "default" : "secondary"}
                          onClick={() => {
                            const current = field.value || [];
                            const updated = isSelected
                              ? current.filter((s: string) => s !== skill)
                              : [...current, skill];
                            field.onChange(updated);
                          }}
                          className={`h-auto rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                            isSelected
                              ? "shadow-md ring-2 ring-primary ring-offset-2 ring-offset-background"
                              : "bg-secondary/10 text-secondary-foreground hover:bg-secondary/20 border border-transparent"
                          }`}
                        >
                          {skill}
                        </Button>
                      );
                    })}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
 
          <FormField
            control={control}
            name="bio"
            rules={{ maxLength: { value: 300, message: "Bio cannot exceed 300 characters" } }}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base font-semibold">Short Bio</FormLabel>
                <FormControl>
                  <textarea
                    {...field}
                    className="flex min-h-[120px] w-full rounded-xl border border-input bg-transparent px-4 py-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    placeholder="Tell us a little about yourself (optional)..."
                  />
                </FormControl>
                <div className="flex justify-end">
                  <span className="text-xs text-muted-foreground">
                    {field.value?.length || 0}/300 characters
                  </span>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      )}
 
      {}
      {currentStep === 3 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground">Final Step</h2>
            <p className="text-muted-foreground">We need your phone number to connect you with students.</p>
          </div>
 
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <FormField
              control={control}
              name="phone"
              rules={{ 
                required: "Phone number is required",
                pattern: {
                  value: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
                  message: "Please enter a valid phone number"
                }
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-semibold">Phone Number</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        {...field}
                        type="tel"
                        className="h-14 rounded-xl pl-12 text-lg"
                        placeholder="+1 555-123-4567"
                      />
                    </div>
                  </FormControl>
                  <FormDescription>
                    We'll use this to verify your account and for session bookings.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
 
          <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-800 dark:bg-blue-900/20 dark:text-blue-200">
            <p className="flex gap-2">
              <span className="font-bold">Note:</span>
              By clicking "Create Account", you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      )}
 
      {}
      <div className="flex items-center justify-between pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={handleBack}
          disabled={currentStep === 1 || isSubmitting}
          className={`gap-2 ${currentStep === 1 ? "invisible" : ""}`}
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
 
        {currentStep < STEPS.length ? (
          <Button 
            type="button" 
            onClick={handleNext}
            className="gap-2 px-8"
            size="lg"
          >
            Next Step
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="gap-2 px-8"
            size="lg"
          >
            {isSubmitting ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Creating Account...
              </>
            ) : (
              <>
                Create Account
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        )}
      </div>
 
      {submitError && (
        <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          {submitError}
        </div>
      )}
    </Form>
  );
}
 
 
 
function FloatingLabelInput({ 
  field, 
  label, 
  type = "text", 
  placeholder 
}: { 
  field: any; 
  label: string; 
  type?: string; 
  placeholder?: string; 
}) {
  return (
    <FormItem className="relative space-y-0">
      <FormControl>
        <Input
          {...field}
          type={type}
          className="peer h-14 rounded-xl border-input bg-transparent px-4 pt-6 pb-2 text-base shadow-sm placeholder:text-transparent focus-visible:ring-2 focus-visible:ring-primary/20"
          placeholder={placeholder || " "} 
        />
      </FormControl>
      <FormLabel className="absolute left-4 top-4 z-10 origin-[0] -translate-y-3 scale-75 transform cursor-text text-muted-foreground duration-200 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-primary">
        {label}
      </FormLabel>
      <FormMessage className="mt-1" />
    </FormItem>
  );
}