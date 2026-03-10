"use client";
 
import React from "react";
import { ArrowRight, Check, Loader, Send } from "lucide-react";
import { FormProvider, useWvcForm } from "@/integrations/forms/FormProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
 
 
const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
 
export default function JoinTheEcosystem() {
  return (
    <section data-section-id="34071"
      id="join-our-learning-community"
      className="dark bg-background text-foreground relative overflow-hidden py-24 px-4 sm:px-6 lg:px-8"
    >
      {}
      <div className="absolute inset-0 bg-[#0c0c1d]" />
      <div 
        className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 40L40 40L40 0L39 0L39 39L0 39L0 40Z' fill='%234f46e5' fill-opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      />
 
      <div className="relative mx-auto max-w-3xl z-10">
        <div className="text-center mb-16">
          <span className="text-secondary text-sm font-mono tracking-widest uppercase mb-3 block">
            Start Exchanging
          </span>
          <h2 className="text-5xl md:text-7xl font-sans font-extrabold tracking-tighter text-foreground mb-6">
            Ready to level up?
          </h2>
          <p className="text-muted-foreground text-xl max-w-xl mx-auto leading-relaxed font-sans">
            Register now to share your skills, learn from peers, and build your professional network within the SkillSwap community.
          </p>
        </div>
 
        <div className="bg-card/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <FormProvider
            formId="join_ecosystem_form_home"
            sectionName="join-ecosystem"
            defaultValues={{
              full_name: "",
              email: "",
              organization: "",
              role: "",
              interest: "",
              agree_terms: false,
            }}
            validationRules={{
              full_name: { required: true },
              email: { required: true, pattern: "email" },
              agree_terms: { required: true },
            }}
            submitText="Join SkillSwap"
            successMessage="Welcome to the SkillSwap community! Your profile is being prepared."
            errorMessage="There was a problem creating your profile. Please try again."
          >
            <JoinForm />
          </FormProvider>
        </div>
      </div>
    </section>
  );
}
 
function JoinForm() {
  const {
    isSubmitting,
    isSubmitted,
    submitError,
    successMessage,
    handleSubmit,
    resetForm,
    control,
  } = useWvcForm();
 
  if (isSubmitted && !submitError) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="h-24 w-24 rounded-full bg-secondary/20 flex items-center justify-center border border-secondary/30">
          <Check className="h-12 w-12 text-secondary" />
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-bold text-foreground tracking-tight">Profile Created!</h3>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            {successMessage}
          </p>
        </div>
        <Button
          onClick={resetForm}
          variant="outline"
          className="mt-4 border-white/20 hover:bg-white/10 hover:text-white transition-all font-mono"
        >
          Register another student
        </Button>
      </div>
    );
  }
 
  
  const inputClasses =
    "bg-white border-2 border-black rounded-lg px-4 py-6 text-black placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-300";
  
  const textareaClasses =
    "bg-white border-2 border-black rounded-lg px-4 py-4 min-h-[120px] text-black placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-300 resize-none";
 
  return (
    <Form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField
          control={control}
          name="full_name"
          rules={{ required: "Full name is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground text-xs uppercase tracking-widest font-mono font-bold ml-1">
                Student Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Alex Johnson"
                  {...field}
                  className={inputClasses}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
 
        <FormField
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground text-xs uppercase tracking-widest font-mono font-bold ml-1">
                University Email
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="alex@university.edu"
                  {...field}
                  className={inputClasses}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
 
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField
          control={control}
          name="organization"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground text-xs uppercase tracking-widest font-mono font-bold ml-1">
                Major / Department
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Computer Science"
                  {...field}
                  className={inputClasses}
                />
              </FormControl>
              <FormDescription className="ml-1 text-xs text-muted-foreground/60">Optional</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
 
        <FormField
          control={control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground text-xs uppercase tracking-widest font-mono font-bold ml-1">
                Primary Skill to Teach
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="UI Design / Python"
                  {...field}
                  className={inputClasses}
                />
              </FormControl>
              <FormDescription className="ml-1 text-xs text-muted-foreground/60">Optional</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
 
      <FormField
        control={control}
        name="interest"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-foreground text-xs uppercase tracking-widest font-mono font-bold ml-1">
              What skills are you looking to learn?
            </FormLabel>
            <FormControl>
              <Textarea
                placeholder="Tell us what you'd like to master next..."
                {...field}
                className={textareaClasses}
              />
            </FormControl>
            <FormDescription className="ml-1 text-muted-foreground/60">
              Help us match you with the right student mentors.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
 
      <FormField
        control={control}
        name="agree_terms"
        rules={{ required: "You must agree to the terms" }}
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
            <FormControl>
              <input
                type="checkbox"
                checked={field.value}
                onChange={field.onChange}
                className="mt-1 h-5 w-5 shrink-0 rounded border-2 border-primary bg-white ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 accent-primary cursor-pointer"
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel className="text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                I agree to the SkillSwap terms and student privacy policy
              </FormLabel>
              <FormMessage />
            </div>
          </FormItem>
        )}
      />
 
      {submitError && (
        <div className="p-4 bg-destructive/20 border border-destructive/40 rounded-lg text-sm text-destructive-foreground flex items-center gap-2">
          <span className="text-lg"></span> {submitError}
        </div>
      )}
 
      <div className="pt-6 flex justify-end">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-auto min-w-[200px] bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-[0_0_30px_-5px_var(--color-primary)] hover:scale-105 font-bold uppercase tracking-widest"
          size="lg"
        >
          {isSubmitting ? (
            <>
              <Loader className="animate-spin mr-2 h-5 w-5" />
              Syncing...
            </>
          ) : (
            <>
              Join SkillSwap <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>
      </div>
    </Form>
  );
}