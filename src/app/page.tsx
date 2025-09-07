import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
      <section className="w-full py-20 md:py-32 lg:py-40 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-gray-800">
                  Drive Growth with <span className="text-primary">Data-Driven</span> Marketing
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                   We help businesses scale their digital presence through strategic SEO, targeted PPC campaigns, engaging social media, and conversion-focused marketing strategies.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/contact">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="text-primary hover:bg-primary/10">
                  <Link href="/services">View Services</Link>
                </Button>
              </div>
            </div>
             <div className="flex justify-center items-center">
              <div className="grid grid-cols-2 gap-8 text-center">
                  <div className="space-y-2">
                    <p className="text-4xl font-bold text-primary font-headline">300%</p>
                    <p className="text-muted-foreground">ROI increase</p>
                  </div>
                   <div className="space-y-2">
                    <p className="text-4xl font-bold text-primary font-headline">150+</p>
                    <p className="text-muted-foreground">Happy Clients</p>
                  </div>
                   <div className="space-y-2">
                    <p className="text-4xl font-bold text-accent font-headline">95%</p>
                    <p className="text-muted-foreground">Client Retention</p>
                  </div>
                   <div className="space-y-2">
                    <p className="text-4xl font-bold text-accent font-headline">24/7</p>
                    <p className="text-muted-foreground">Support</p>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-secondary">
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

      <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Our Services</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Comprehensive digital marketing solutions to drive growth and maximize your ROI.
              </p>
            </div>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
            {services.map((service) => (
              <Card key={service.title} className="shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-transparent hover:border-primary">
                <CardHeader className="items-start">
                  <div className="mb-4 bg-primary/10 rounded-md w-12 h-12 flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl text-left">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-left">{service.description}</p>
                </CardContent>
                 <CardFooter>
                    <Link href="/services" className="font-semibold text-primary hover:underline">
                        Learn More <ArrowRight className="inline-block ml-1 h-4 w-4" />
                    </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
           <div className="text-center mt-16">
             <Button asChild size="lg" variant="outline">
                <Link href="/services">
                  View All Services
                </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="why-us" className="w-full py-12 md:py-24 lg:py-32 bg-gray-900 text-white">
          <div className="container px-4 md:px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                      <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary font-semibold mb-2">Why Growth Meta</div>
                      <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-4">Everything you need to grow your business</h2>
                      <p className="text-gray-300 mb-6">We combine strategy, data, and technology to deliver marketing solutions that drive real, measurable results.</p>
                      <ul className="space-y-4">
                          <li className="flex items-start">
                              <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <h3 className="font-semibold">Data-Driven Approach</h3>
                                  <p className="text-gray-400">Our strategy is backed by comprehensive data analysis and insights.</p>
                              </div>
                          </li>
                          <li className="flex items-start">
                              <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <h3 className="font-semibold">Experienced Team</h3>
                                  <p className="text-gray-400">Our team of experts brings years of industry knowledge and success.</p>
                              </div>
                          </li>
                           <li className="flex items-start">
                              <CheckCircle className="h-6 w-6 text-accent mr-3 mt-1 flex-shrink-0" />
                              <div>
                                  <h3 className="font-semibold">Proven Results</h3>
                                  <p className="text-gray-400">We have a proven track record of helping clients achieve their digital goals.</p>
                              </div>
                          </li>
                      </ul>
                  </div>
                  <div className="bg-primary/10 p-8 rounded-lg">
                      <h3 className="text-2xl font-bold font-headline mb-4 text-white">Ready to get started?</h3>
                      <p className="text-gray-300 mb-6">Let's discuss how we can help you achieve your growth objectives. Get in touch for a free consultation.</p>
                       <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-200">
                            <Link href="/contact">
                                Schedule a Free Call <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                  </div>
              </div>
          </div>
      </section>

      <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-white">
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
                    <Card className="h-full flex flex-col justify-between bg-secondary border-0">
                        <CardContent className="pt-6 space-y-4">
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-yellow-400 stroke-yellow-400" />
                            ))}
                          </div>
                          <blockquote className="text-muted-foreground text-lg">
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
            <CarouselPrevious className="-left-4 md:-left-12" />
            <CarouselNext className="-right-4 md:-right-12" />
          </Carousel>
        </div>
      </section>

      <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Latest Insights</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Stay up to date with the latest digital marketing trends, strategies, and success stories from our team.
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
                    <CardDescription>{item.category}</CardDescription>
                    <CardTitle className="font-headline group-hover:text-primary transition-colors">{item.title}</CardTitle>
                  </CardHeader>
                   <CardContent>
                     <p className="text-muted-foreground text-sm line-clamp-3">{item.description}</p>
                   </CardContent>
                   <CardFooter>
                       <span className="text-primary font-semibold">Read More <ArrowRight className="inline-block w-4 h-4 ml-1"/></span>
                   </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">
                View All Articles
              </Link>
            </Button>
          </div>
        </div>
      </section>


      <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-white">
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

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary">
        <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 text-white">Ready to Start a Project?</h2>
            <p className="max-w-2xl mx-auto text-primary-foreground/90 md:text-xl mb-8">
                Let's build something amazing together. Reach out to us and we'll get back to you as soon as possible.
            </p>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-200">
                <Link href="/contact">
                    Contact Us Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
