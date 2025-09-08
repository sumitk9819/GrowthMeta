import Image from 'next/image';
import Link from 'next/link';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { blogPosts } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BlogPage() {
  const publishedPosts = blogPosts.filter(item => item.status === 'published');

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Our Blog</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Insights, trends, and strategies in the world of digital marketing, design, and technology.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {publishedPosts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.id} className="group block">
            <Card className="overflow-hidden h-full flex flex-col transform transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={post.imageUrl}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  alt={post.imageAlt}
                  data-ai-hint="blog post header"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardDescription>{new Date(post.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
                <CardTitle className="font-headline text-xl group-hover:text-primary">{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-sm line-clamp-3">{post.metaDescription}</p>
              </CardContent>
              <CardFooter>
                 <span className="text-primary font-semibold">Read More <ArrowRight className="inline-block w-4 h-4 ml-1"/></span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
       <section className="w-full py-16 md:py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 text-primary">Have an idea for a blog post?</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-8">
            We'd love to hear from you! Get in touch and share your thoughts.
        </p>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/contact">
                Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
        </Button>
      </section>
    </div>
  );
}
