import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { services } from '@/lib/data';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function ServicesPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We offer a comprehensive suite of digital services designed to elevate your brand, engage your audience, and drive business growth.
          </p>
        </div>
      </div>

      <div className="bg-secondary">
        <div className="container mx-auto px-4 py-16 md:px-6 md:py-24">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                    <Card key={service.title} className="flex flex-col">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/10 rounded-md w-12 h-12 flex items-center justify-center">
                                    <service.icon className="w-6 h-6 text-primary" />
                                </div>
                                <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{service.details}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </div>

       <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold mb-2">Our Approach</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-4">A Tailored Strategy for Every Client</h2>
              <p className="text-muted-foreground mb-6">We don't believe in one-size-fits-all solutions. Our process begins with a deep dive into your unique challenges and objectives, allowing us to craft a bespoke strategy that delivers measurable results.</p>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Collaborative workshops to define goals</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Data-driven insights to inform strategy</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Agile methodology for flexible development</span>
                </li>
                 <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Transparent communication and regular reporting</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <Image
                src="https://picsum.photos/600/500?random=30"
                width={600}
                height={500}
                alt="Strategy session"
                data-ai-hint="strategy meeting whiteboard"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-secondary">
        <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 text-primary">Have a Project in Mind?</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-8">
                Let's discuss how our services can help you achieve your goals. Get in touch for a free consultation.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">
                    Request a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </div>
      </section>
    </>
  );
}
