'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin, Loader2 } from 'lucide-react';
import { Icons } from '@/components/icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Subscribing email:', email);
    
    toast({
      title: 'Subscribed!',
      description: 'Thank you for subscribing to our newsletter.',
    });
    setEmail('');
    setIsSubscribing(false);
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Icons.logo className="h-8 w-8" />
              <span className="text-xl font-bold font-headline text-white">Growth Meta</span>
            </Link>
            <p className="text-gray-400">
              Growth Meta helps businesses scale their digital presence through strategic SEO, PPC, and social media marketing.
            </p>
             <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-6 w-6" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 font-headline text-white">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Web Design</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Web Development</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">Branding</Link></li>
            </ul>
          </div>
           <div>
            <h3 className="text-lg font-semibold mb-4 font-headline text-white">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/why-us" className="text-gray-400 hover:text-white transition-colors">Why Us</Link></li>
              <li><Link href="/portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
             <h3 className="text-lg font-semibold font-headline text-white">Subscribe to our Newsletter</h3>
             <p className="text-gray-400">Get the latest insights and updates from our team.</p>
             <form className="flex gap-2" onSubmit={handleSubscribe}>
                <Input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-gray-800 border-gray-700 text-white" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubscribing}
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isSubscribing}>
                  {isSubscribing ? <Loader2 className="animate-spin" /> : 'Subscribe'}
                </Button>
             </form>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Growth Meta. All Rights Reserved. | <Link href="/admin/login" className="hover:text-white">Admin Login</Link></p>
        </div>
      </div>
    </footer>
  );
}
