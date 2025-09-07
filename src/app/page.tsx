import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { featuredPortfolio, services, testimonials, clientLogos, faqs } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
                  Crafting Digital Excellence
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  We build beautiful, functional, and user-centric digital experiences that drive results for your
                  business.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/portfolio">View Our Work</Link>
                </Button>
              </div>
            </div>
            <Image
              src="https://picsum.photos/600/600"
              width="600"
              height="600"
              alt="Hero"
              data-ai-hint="abstract digital art"
              className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full"
            />
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex justify-center items-center">
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
              {clientLogos.map((logo, index) => (
                <Image
                  key={index}
                  src={logo.src}
                  width={logo.width}
                  height={logo.height}
                  alt={logo.alt}
                  className="grayscale hover:grayscale-0 transition-all"
                  data-ai-hint="company logo"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">Our Services</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Do Best</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From initial concept to final launch, we provide a complete suite of services to bring your digital vision to life.
              </p>
            </div>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
            {services.map((service) => (
              <Card key={service.title} className="hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="mb-4 bg-primary/10 rounded-md w-12 h-12 flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
             <Button asChild size="lg" variant="default">
                <Link href="/services">
                  Learn More About Our Services <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
               <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold">Featured Work</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Recent Projects</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Check out some of our recent projects that showcase our commitment to quality and innovation.
              </p>
            </div>
          </div>
          <div className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 mt-12">
            {featuredPortfolio.map((item) => (
              <Link href={`/portfolio/${item.slug}`} key={item.id} className="group block">
                <Card className="overflow-hidden h-full transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  <Image
                    src={item.imageUrl}
                    width={600}
                    height={400}
                    alt={item.title}
                    data-ai-hint="website project screenshot"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <CardHeader>
                    <CardTitle className="font-headline group-hover:text-primary transition-colors">{item.title}</CardTitle>
                    <CardDescription>{item.category}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/portfolio">
                Explore All Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="why-us" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                      <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold mb-2">Why Choose Us</div>
                      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-4">Your Partner in Digital Growth</h2>
                      <p className="text-muted-foreground mb-6">We're more than just a digital agency; we're your strategic partner. We immerse ourselves in your brand to deliver solutions that are not only visually stunning but also drive tangible business results.</p>
                      <ul className="space-y-4">
                          <li className="flex items-start">
                              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <h3 className="font-semibold">Results-Driven</h3>
                                  <p className="text-muted-foreground">Our primary focus is on achieving your business goals.</p>
                              </div>
                          </li>
                          <li className="flex items-start">
                              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <h3 className="font-semibold">Collaborative Process</h3>
                                  <p className="text-muted-foreground">We work with you, not just for you, every step of the way.</p>
                              </div>
                          </li>
                           <li className="flex items-start">
                              <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <h3 className="font-semibold">Expert Team</h3>
                                  <p className="text-muted-foreground">A dedicated team of designers, developers, and strategists.</p>
                              </div>
                          </li>
                      </ul>
                       <div className="mt-8">
                         <Button asChild size="lg">
                            <Link href="/why-us">
                                Discover the Difference <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                      </div>
                  </div>
                  <div>
                      <Image 
                        src="https://picsum.photos/600/500" 
                        width={600} 
                        height={500}
                        data-ai-hint="team collaboration office"
                        alt="Team Collaboration" 
                        className="rounded-lg shadow-xl" />
                  </div>
              </div>
          </div>
      </section>

      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-5xl font-headline mb-12">
            What Our Clients Say
          </h2>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col justify-between">
                        <CardContent className="pt-6 space-y-4">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-accent stroke-accent" />
                            ))}
                          </div>
                          <blockquote className="text-muted-foreground italic text-lg">
                            &ldquo;{testimonial.quote}&rdquo;
                          </blockquote>
                        </CardContent>
                        <CardHeader className="flex flex-row items-center gap-4">
                          <Avatar>
                            <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-base">{testimonial.name}</CardTitle>
                            <CardDescription>{testimonial.title}</CardDescription>
                          </div>
                        </CardHeader>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
            <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Have questions? We have answers. Here are some of the most common questions we get.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 text-primary">Ready to Start a Project?</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-8">
                Let's build something amazing together. Reach out to us and we'll get back to you as soon as possible.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">
                    Contact Us Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
