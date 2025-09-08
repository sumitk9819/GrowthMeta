import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import PortfolioForm from '@/components/portfolio-form';
import { portfolioItems } from '@/lib/data';

export default async function EditPortfolioItemPage({ params }: { params: { id: string } }) {
  const awaitedParams = await params;
  const item = portfolioItems.find((p) => p.id === awaitedParams.id);

  if (!item) {
    notFound();
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/admin/dashboard/portfolio">
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0 font-headline">
          Edit: {item.title}
        </h1>
      </div>
      <PortfolioForm initialData={item} />
    </div>
  );
}
