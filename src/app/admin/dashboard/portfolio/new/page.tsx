import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PortfolioForm from '@/components/portfolio-form';

export default function NewPortfolioItemPage() {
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
                New Portfolio Item
            </h1>
        </div>
        <PortfolioForm />
    </div>
  );
}
