'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const navLinks = [
  { href: '/', label: 'Home' },
  { 
    href: '/services', 
    label: 'Services',
    subLinks: [
        { href: '/services/seo', label: 'Search Engine Optimization' },
        { href: '/services/ppc', label: 'Pay-Per-Click Advertising' },
        { href: '/services/social', label: 'Social Media Management' },
    ]
  },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/why-us', label: 'Why Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Icons.logo className="h-8 w-8 text-primary" />
          <span className="font-bold text-lg sm:inline-block font-headline">Growth Meta</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {navLinks.map((link) => (
            link.subLinks ? (
                <DropdownMenu key={link.href}>
                    <DropdownMenuTrigger asChild>
                         <Link
                            href={link.href}
                            className={cn(
                                'transition-colors hover:text-primary flex items-center gap-1',
                                pathname.startsWith(link.href) ? 'text-primary font-semibold' : 'text-muted-foreground'
                            )}
                            >
                            {link.label}
                        </Link>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {link.subLinks.map(subLink => (
                            <DropdownMenuItem key={subLink.href} asChild>
                                <Link href={subLink.href}>{subLink.label}</Link>
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            ) : (
                <Link
                key={link.href}
                href={link.href}
                className={cn(
                    'transition-colors hover:text-primary',
                    pathname === link.href ? 'text-primary font-semibold' : 'text-muted-foreground'
                )}
                >
                {link.label}
                </Link>
            )
          ))}
        </nav>

        <div className="flex items-center justify-end space-x-2">
          <Button asChild className="hidden md:flex">
            <Link href="/contact">Get Started</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
            <nav className="flex flex-col items-center space-y-4 text-base font-medium p-4 border-t">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'w-full text-center p-2 rounded-md transition-colors hover:bg-muted',
                  pathname === link.href ? 'text-primary font-semibold bg-muted' : 'text-muted-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full bg-primary text-primary-foreground mt-4">
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Get Started</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
