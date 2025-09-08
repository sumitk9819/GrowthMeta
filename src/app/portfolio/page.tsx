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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { portfolioItems } from '@/lib/data';
import type { PortfolioItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const categories = ['All', ...Array.from(new Set(portfolioItems.map((item) => item.category)))];

export default function PortfolioPage() {
  const publishedItems = portfolioItems.filter(item => item.status === 'published');

  const itemsByCategory = (category: string): PortfolioItem[] => {
    if (category === 'All') return publishedItems;
    return publishedItems.filter((item) => item.category === category);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Our Work</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          We take pride in our craft. Explore a selection of projects that demonstrate our skills, creativity, and dedication to excellence.
        </p>
      </div>

      <Tabs defaultValue="All" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-2 md:grid-cols-4">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        {categories.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {itemsByCategory(category).map((item) => (
                <Link href={`/portfolio/${item.slug}`} key={item.id} className="group">
                  <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className="relative aspect-[3/2] w-full">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        data-ai-hint="website project screenshot"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <CardHeader>
                      <Badge variant="secondary" className="w-fit mb-2">{item.category}</Badge>
                      <CardTitle className="font-headline text-xl group-hover:text-primary">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm line-clamp-3">{item.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
