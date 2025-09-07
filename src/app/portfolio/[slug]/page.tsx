import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { portfolioItems } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }));
}

export default function PortfolioDetailPage({ params }: { params: { slug: string } }) {
  const item = portfolioItems.find((p) => p.slug === params.slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link href="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
        </div>

        <article className="space-y-8">
          <header className="space-y-4">
            <Badge variant="secondary" className="w-fit">{item.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{item.title}</h1>
            <p className="text-lg md:text-xl text-muted-foreground">{item.description}</p>
          </header>

          <Image
            src={item.imageUrl}
            alt={item.title}
            width={1200}
            height={800}
            data-ai-hint="website project screenshot"
            className="w-full rounded-lg shadow-lg object-cover aspect-video"
          />

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p>{item.longDescription}</p>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold font-headline mb-4">Technologies Used</h2>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            </div>
          )}

          <div className="pt-8 text-center">
            <Button size="lg" className="bg-accent hover:bg-accent/90" asChild>
                <Link href="/contact">
                    Start Your Project
                </Link>
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}
