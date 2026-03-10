"use client";
 
import React from "react";
import { Calendar, User, ArrowRight, Share2 } from "lucide-react";
import { PostsProvider, usePosts } from "@/integrations/wordpress/WordPressPostsProvider";
import { WP_Query } from "@/integrations/wordpress/wp_query";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { AspectRatio } from "@/components/ui/aspect-ratio";
 
 
function SinglePostConsumer() {
  const { posts, loading, error } = usePosts();
 
  if (loading) {
    return (
      <div data-section-id="23232" className="w-full max-w-4xl mx-auto space-y-8 animate-pulse">
        <div className="h-12 bg-muted rounded-xl w-3/4" />
        <div className="h-6 bg-muted rounded-xl w-1/2" />
        <div className="aspect-video bg-muted rounded-2xl w-full" />
        <div className="space-y-4">
          <div className="h-4 bg-muted rounded-md w-full" />
          <div className="h-4 bg-muted rounded-md w-full" />
          <div className="h-4 bg-muted rounded-md w-5/6" />
        </div>
      </div>
    );
  }
 
  if (error) {
    return (
      <div className="w-full text-center py-20">
        <p className="text-destructive font-medium mb-4">Error loading the skill guide.</p>
        <Button variant="outline" className="rounded-xl" onClick={() => window.location.reload()}>Retry Connection</Button>
      </div>
    );
  }
 
  if (!posts || posts.length === 0) {
    return (
      <div className="w-full text-center py-20">
        <h1 className="text-2xl font-bold text-foreground">Guide not found</h1>
        <p className="text-muted-foreground mt-2">The learning resource you are looking for is currently unavailable.</p>
        <div className="mt-6">
          <Link to="/HomePage">
            <Button className="rounded-xl">Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }
 
  const post = posts[0];
  const date = post.date ? new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }) : "";
 
  return (
    <article className="w-full max-w-4xl mx-auto">
      {/* Post Header */}
      <header className="mb-8 text-center md:text-left">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground mb-6">
          {post.categories && post.categories.length > 0 && (
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold tracking-tight">
              {post.categories[0].name}
            </span>
          )}
          <div className="flex items-center gap-1 font-medium">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{date}</span>
          </div>
          {post.author && (
            <div className="flex items-center gap-1 font-medium">
              <User className="w-4 h-4 text-primary" />
              <span>{post.author.name}</span>
            </div>
          )}
        </div>
 
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground mb-6 leading-tight">
          {post.title}
        </h1>
      </header>
 
      {/* Featured Image */}
      {post.featuredImage && (
        <div className="mb-10 rounded-2xl overflow-hidden shadow-xl border border-border/50">
          <AspectRatio ratio={16 / 9}>
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </AspectRatio>
        </div>
      )}
 
      {/* Post Content */}
      <div 
        className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 leading-relaxed font-sans [&_p]:mb-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:tracking-tight [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_li]:mb-2 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-6 [&_blockquote]:bg-accent/30 [&_blockquote]:py-1 [&_img]:rounded-2xl [&_img]:my-8 [&_img]:shadow-md"
        dangerouslySetInnerHTML={{ __html: post.content || "" }}
      />
 
      {/* Author Bio */}
      <div className="mt-12 pt-8 border-t border-border">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-card p-6 rounded-2xl border border-border/50 shadow-sm">
          <Avatar className="w-16 h-16 border-2 border-background shadow-md">
            <AvatarImage src={post.author?.avatar?.["96"] || ""} alt={post.author?.name} />
            <AvatarFallback className="bg-muted"><User className="w-8 h-8 text-muted-foreground" /></AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-bold text-foreground mb-1">About {post.author?.name || "the Skill Mentor"}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed font-sans">
              {post.author?.name} is a dedicated contributor to the SkillSwap community. They share insights on peer-to-peer learning, academic collaboration, and student skill development.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2 rounded-xl hover:bg-accent hover:text-accent-foreground transition-colors">
              <Share2 className="w-4 h-4" /> Share Guide
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
 
 
function RelatedPostsConsumer() {
  const { posts, loading, error } = usePosts();
 
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((_, i) => (
          <div key={i} data-index={i} className="space-y-4">
            <div className="aspect-[4/3] bg-muted rounded-2xl w-full animate-pulse" />
            <div className="h-6 bg-muted rounded-xl w-3/4 animate-pulse" />
            <div className="h-4 bg-muted rounded-xl w-full animate-pulse" />
          </div>
        ))}
      </div>
    );
  }
 
  if (error || !posts || posts.length === 0) {
    return null; 
  }
 
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {posts.map((post, i) => (
        <Card key={post.id} data-index={i} className="group overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-xl transition-all duration-300 h-full flex flex-col rounded-2xl bg-card">
          <div className="relative overflow-hidden aspect-[4/3]">
            {post.featuredImage ? (
              <img
                src={post.featuredImage}
                alt={post.title}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                <span className="text-sm font-medium">Image Coming Soon</span>
              </div>
            )}
            {post.categories && post.categories.length > 0 && (
              <div className="absolute top-3 left-3">
                <span className="bg-background/95 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-lg shadow-md border border-border/50">
                  {post.categories[0].name}
                </span>
              </div>
            )}
          </div>
          
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 font-medium">
              <Calendar className="w-3 h-3 text-primary" />
              <span>
                {post.date ? new Date(post.date).toLocaleDateString() : ""}
              </span>
            </div>
            <CardTitle className="text-xl line-clamp-2 group-hover:text-primary transition-colors tracking-tight font-bold">
              <Link to={post.link || "#"}>
                {post.title}
              </Link>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-grow">
            <CardDescription className="line-clamp-3 text-sm font-sans leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: post.excerpt || "" }} />
            </CardDescription>
          </CardContent>
          
          <CardFooter className="pt-0">
            <Link to={post.link || "#"} className="w-full">
              <Button variant="ghost" className="w-full justify-between group/btn hover:bg-primary/5 rounded-xl font-semibold">
                Read Full Guide
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
 
 
export default function SinglePostTemplateSection() {
  
  // Get current post query params
  const currentParams = typeof wvcClient !== 'undefined' ? wvcClient.getCurrentWPQueryParams() : {};
  const singlePostQuery = new WP_Query(currentParams);
 
  
  // Related posts query
  const relatedPostsQuery = new WP_Query({
    per_page: 3,
    ignore_sticky: true,
  });
 
  return (
    <section id="single-post-template-section" className="bg-background text-foreground py-16 md:py-24">
      <div className="container mx-auto px-4">
        
        {/* Main Post Content */}
        <PostsProvider wp_query={singlePostQuery}>
          <SinglePostConsumer />
        </PostsProvider>
 
        {/* Divider */}
        <div className="max-w-4xl mx-auto my-16">
          <Separator className="bg-border/50" />
        </div>
 
        {/* Related Posts Section */}
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tighter">
              Explore More Learning Guides
            </h2>
            <Link to="/SkillDirectoryPage">
              <Button variant="outline" className="hidden md:flex rounded-xl border-primary/20 hover:bg-primary/5 hover:text-primary font-semibold">
                View All Guides
              </Button>
            </Link>
          </div>
          
          <PostsProvider wp_query={{ per_page: 3, ignore_sticky: true }}>
            <RelatedPostsConsumer />
          </PostsProvider>
          
          <div className="mt-8 md:hidden flex justify-center">
            <Link to="/SkillDirectoryPage">
              <Button variant="outline" className="w-full rounded-xl border-primary/20 font-semibold">
                View All Guides
              </Button>
            </Link>
          </div>
        </div>
 
      </div>
    </section>
  );
}