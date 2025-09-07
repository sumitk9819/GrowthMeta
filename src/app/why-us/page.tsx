import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { teamMembers, processSteps } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function WhyUsPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold mb-2">Why Choose Us</div>
                <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-6">Your Partner in Digital Innovation and Growth</h1>
                <p className="text-lg text-muted-foreground mb-6">
                    We are a team of passionate creators, thinkers, and problem-solvers dedicated to crafting exceptional digital experiences. We blend creativity with technology to deliver solutions that not only look great but also drive real business value.
                </p>
                <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span>Proven track record of success</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span>Commitment to quality and innovation</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span>Transparent and collaborative partnership</span>
                    </li>
                </ul>
            </div>
            <div>
                <Image
                    src="https://picsum.photos/600/500?random=25"
                    width={600}
                    height={500}
                    alt="Agency team"
                    data-ai-hint="creative agency team"
                    className="rounded-lg shadow-xl"
                />
            </div>
        </div>
      </div>

      <section className="bg-secondary w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Meet the Experts</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Our diverse team of developers, designers, and strategists is the driving force behind our success.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center">
                <CardContent className="pt-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold font-headline">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                  <p className="text-muted-foreground mt-2 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Process</h2>
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                We follow a structured and transparent process to ensure your project is a resounding success from start to finish.
                </p>
            </div>
            <div className="relative">
                <div className="hidden md:block absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-0.5 bg-border"></div>
                {processSteps.map((step, index) => (
                    <div key={step.step} className="md:grid md:grid-cols-2 md:items-center md:gap-12 mb-8 md:mb-0">
                        <div className={`p-4 ${index % 2 === 0 ? 'md:text-right' : 'md:order-2 md:text-left'}`}>
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-4">
                                {step.step}
                            </div>
                            <h3 className="text-2xl font-bold font-headline mb-2">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                        <div className="hidden md:flex items-center justify-center relative">
                             <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background z-10"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-secondary">
        <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4 text-primary">Let's Create Something Great</h2>
            <p className="max-w-2xl mx-auto text-muted-foreground md:text-xl mb-8">
                Ready to see how our team can help your business thrive? Let's connect and start building the future, together.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">
                    Start a Conversation <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </div>
      </section>
    </>
  );
}
