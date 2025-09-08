import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { services } from '@/lib/data';
import ServiceForm from '@/components/service-form';

export default async function EditServicePage({ params }: { params: { title: string } }) {
  const awaitedParams = await params;
  const decodedTitle = decodeURIComponent(awaitedParams.title);
  const service = services.find((s) => s.title === decodedTitle);

  if (!service) {
    notFound();
  }
  
  // We can't pass the icon component from a server component to a client component
  const { icon, ...editableServiceData } = service;

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/admin/dashboard/services">
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0 font-headline">
          Edit: {service.title}
        </h1>
      </div>
      <ServiceForm initialData={editableServiceData} />
    </div>
  );
}
