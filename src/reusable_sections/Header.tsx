import React, { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { MenuProvider, useMenu } from "@/integrations/wordpress/WordPressMenuProvider";
import { cn } from "@/lib/utils";
 
 
 
function DesktopMenuConsumer() {
  const { menuItems, loading } = useMenu();
 
  if (loading) {
    return (
      <div data-section-id="48039" className="flex gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-9 w-20 bg-muted/20 animate-pulse rounded-md" />
        ))}
      </div>
    );
  }
 
  
  const items = menuItems.length > 0 ? menuItems : [
    { id: '1', label: 'Directory', href: '/SkillDirectoryPage' },
    { id: '2', label: 'Exchange', href: '#' },
    { id: '3', label: 'Dashboard', href: '#' },
    { id: '4', label: 'Join Us', href: '/RegisterPage' },
  ];
 
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        {items.map((item) => (
          <NavigationMenuItem key={item.id}>
            <NavigationMenuLink asChild>
              <Link
                to={item.href || "#"}
                className={cn(
                  navigationMenuTriggerStyle(),
                  "bg-transparent hover:bg-transparent focus:bg-transparent text-foreground/70 hover:text-primary focus:text-primary transition-colors relative font-medium tracking-tight after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all hover:after:w-full"
                )}
              >
                {item.label}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
 
function MobileMenuConsumer({ onClose }: { onClose: () => void }) {
  const { menuItems, loading } = useMenu();
 
  if (loading) {
    return (
      <div className="flex flex-col gap-4 p-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-10 w-full bg-muted/20 animate-pulse rounded-md" />
        ))}
      </div>
    );
  }
 
  const items = menuItems.length > 0 ? menuItems : [
    { id: '1', label: 'Directory', href: '/SkillDirectoryPage' },
    { id: '2', label: 'Exchange', href: '#' },
    { id: '3', label: 'Dashboard', href: '#' },
    { id: '4', label: 'Join Us', href: '/RegisterPage' },
  ];
 
  return (
    <nav className="flex flex-col gap-2 p-4">
      {items.map((item) => (
        <Link
          key={item.id}
          to={item.href || "#"}
          className="flex items-center py-3 px-4 text-lg font-bold tracking-tight text-foreground/90 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
          onClick={onClose}
        >
          {item.label}
        </Link>
      ))}
      <div className="mt-4 flex flex-col gap-3 px-4">
        <Button variant="ghost" className="w-full justify-start px-0 text-lg font-bold tracking-tight hover:bg-transparent hover:text-primary">
          <User className="mr-2 h-5 w-5" />
          Sign In
        </Button>
        <Button className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:opacity-90 hover:shadow-primary/20 transition-all font-bold">
          Join SkillSwap
        </Button>
      </div>
    </nav>
  );
}
 
 
 
export default function SkilltaskHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
 
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href]') as HTMLAnchorElement | null;
 
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (!href) return;
 
        let hash = '';
        if (href.startsWith('#')) {
          hash = href;
        } else if (href.startsWith('/') && href.includes('#')) {
          const [path, hashPart] = href.split('#');
          if (path === '/' || path === window.location.pathname) {
            hash = '#' + hashPart;
          }
        }
 
        if (hash && hash !== '#') {
          const element = document.querySelector(hash);
          if (element) {
            e.preventDefault();
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setIsMobileMenuOpen(false); 
          }
        }
      }
    };
 
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);
 
  return (
    <header
      id="header"
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-border/40 shadow-md"
          : "bg-background"
      )}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {}
        <div className="flex-shrink-0">
          <Link to="/HomePage" className="block">
            <img
              src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1574423/img/skilltask_logo.png"
              alt="SkillSwap"
              className="h-8 w-auto object-contain brightness-110"
            />
          </Link>
        </div>
 
        {}
        <div className="hidden md:flex items-center justify-center flex-1 px-8">
          <MenuProvider menu_id="33">
            <DesktopMenuConsumer />
          </MenuProvider>
        </div>
 
        {}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-foreground/70 hover:text-primary hover:bg-transparent font-bold tracking-tight">
            Sign In
          </Button>
          <Button className="rounded-xl bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:opacity-90 hover:shadow-primary/25 transition-all duration-300 px-8 font-bold tracking-tight">
            Join SkillSwap
          </Button>
        </div>
 
        {}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-foreground hover:bg-primary/10"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-primary" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
 
      {}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-border shadow-2xl animate-in slide-in-from-top-5 duration-200">
          <MenuProvider menu_id="33">
            <MobileMenuConsumer onClose={() => setIsMobileMenuOpen(false)} />
          </MenuProvider>
        </div>
      )}
    </header>
  );
}
