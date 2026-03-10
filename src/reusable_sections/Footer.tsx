"use client";
 
import React from "react";
import { Facebook, Linkedin, Twitter, Send, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Link } from "@/components/common/Link";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { FormProvider, useWvcForm } from "@/integrations/forms/FormProvider";
import { MenuProvider, useMenu } from "@/integrations/wordpress/WordPressMenuProvider";
 
 
 
function NewsletterForm() {
  const { isSubmitting, isSubmitted, handleSubmit, control } = useWvcForm();
 
  if (isSubmitted) {
    return (
      <div data-section-id="23801" className="rounded-xl bg-muted/30 p-4 text-sm text-foreground border border-border/50 backdrop-blur-md">
        <p className="font-sans">Welcome to the SkillSwap community! Check your inbox for the pulse.</p>
      </div>
    );
  }
 
  return (
    <Form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex w-full max-w-sm items-start space-x-2">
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
            <FormItem className="flex-1 space-y-0">
              <FormControl>
                <Input
                  placeholder="student@university.edu"
                  {...field}
                  className="bg-muted/20 border-border/50 text-foreground placeholder:text-muted-foreground/50 focus-visible:ring-primary focus-visible:border-primary h-10 rounded-lg transition-all"
                />
              </FormControl>
              <FormMessage className="text-xs mt-1 text-destructive" />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary hover:bg-primary/90 text-primary-foreground h-10 px-3 shrink-0 rounded-lg shadow-lg shadow-primary/20 transition-all"
        >
          {isSubmitting ? (
            <Loader className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
          <span className="sr-only">Subscribe</span>
        </Button>
      </div>
      <p className="text-xs font-mono text-muted-foreground/60">
        Get notified about new skill matchings and workshops.
      </p>
    </Form>
  );
}
 
function FooterMenuLinks() {
  const { menuItems, loading } = useMenu();
 
  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-index={i}
            className="h-4 w-24 animate-pulse rounded bg-muted/30"
          />
        ))}
      </div>
    );
  }
 
  if (!menuItems || menuItems.length === 0) {
    return null;
  }
 
  return (
    <ul className="space-y-3">
      {menuItems.map((item, i) => (
        <li key={item.id} data-index={i}>
          <Link
            to={item.href || "#"}
            className="text-sm font-sans text-muted-foreground hover:text-white transition-colors duration-200"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
 
export default function Footer() {
  const currentYear = new Date().getFullYear();
 
  const socials = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com",
    },
    {
      name: "Twitter",
      icon: Twitter,
      href: "https://twitter.com",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "https://facebook.com",
    },
  ];
 
  return (
    <footer id="footer" className="bg-background text-foreground border-t border-border/10">
      <div className="container mx-auto px-4 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {}
          <div className="space-y-6">
            <Link to="/HomePage" className="block">
              <img
                src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/libratrack_logo.png"
                alt="LibraTrack Logo"
                className="h-7 w-auto object-contain brightness-110"
              />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-xs font-sans">
              SkillSwap is a peer-to-peer platform where students exchange knowledge, build portfolios, and master new technologies through collaborative learning.
            </p>
          </div>
 
          {}
          <div className="space-y-6">
            <h3 className="text-lg font-bold tracking-tighter text-foreground font-sans">
              Explore
            </h3>
            <MenuProvider menu_id="34" className="w-full">
              <FooterMenuLinks />
            </MenuProvider>
          </div>
 
          {}
          <div className="space-y-6">
            <h3 className="text-lg font-bold tracking-tighter text-foreground font-sans">
              Community
            </h3>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <Link
                  key={social.name}
                  to={social.href}
                  newTab
                  className="group flex size-10 items-center justify-center rounded-xl bg-muted/20 text-muted-foreground transition-all hover:bg-primary hover:text-white hover:shadow-lg hover:shadow-primary/20"
                  aria-label={social.name}
                  data-index={i}
                >
                  <social.icon className="size-5 transition-transform group-hover:scale-110" />
                </Link>
              ))}
            </div>
            <div className="text-sm text-muted-foreground/70 font-sans">
              <p>Follow our journey as we redefine peer-to-peer learning on campus.</p>
            </div>
          </div>
 
          {}
          <div className="space-y-6">
            <h3 className="text-lg font-bold tracking-tighter text-foreground font-sans">
              Join the Pulse
            </h3>
            <FormProvider
              formId="newsletter-footer"
              sectionName="footer"
              defaultValues={{ email: "" }}
              className="w-full"
            >
              <NewsletterForm />
            </FormProvider>
          </div>
        </div>
 
        <Separator className="my-12 bg-border/10" />
 
        {}
        <div className="flex flex-col items-center justify-between gap-6 text-sm text-muted-foreground md:flex-row">
          <p className="font-sans">
            &copy; {currentYear} SkillSwap. Built by students, for students.
          </p>
 
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end font-mono text-xs">
            <Link
              to="#"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <div className="h-4 w-px bg-border/20" />
            <Link
              to="#"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <div className="h-4 w-px bg-border/20" />
            <Link
              to="#"
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}