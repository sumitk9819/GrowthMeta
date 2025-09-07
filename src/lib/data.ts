import type { PortfolioItem, Service, Testimonial } from '@/lib/types';
import { Code, Megaphone, Paintbrush } from 'lucide-react';

export const services: Service[] = [
  {
    title: 'Web Design',
    description: 'We create stunning, user-friendly websites that are tailored to your brand and business goals.',
    icon: Paintbrush,
  },
  {
    title: 'Web Development',
    description: 'Our team builds fast, scalable, and secure web applications using the latest technologies.',
    icon: Code,
  },
  {
    title: 'Digital Marketing',
    description: 'We help you reach your target audience and grow your business through effective digital marketing strategies.',
    icon: Megaphone,
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    slug: 'innovate-corp',
    title: 'Innovate Corp.',
    category: 'Web Design',
    description: 'A complete redesign of the Innovate Corp. marketing website to improve user engagement and lead generation. The project involved creating a new visual identity and a responsive, component-based design system.',
    longDescription: 'The goal was to create a modern and professional website that would reflect Innovate Corp\'s brand values. We focused on a clean layout, intuitive navigation, and compelling calls-to-action. The new design resulted in a 40% increase in user engagement and a 25% increase in lead conversions. The tech stack included Next.js, TypeScript, and Tailwind CSS for a high-performance and maintainable codebase.',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    status: 'published',
  },
  {
    id: '2',
    slug: 'quantum-analytics',
    title: 'Quantum Analytics',
    category: 'Web Development',
    description: 'Developed a complex data visualization dashboard for Quantum Analytics, enabling them to process and display large datasets in real-time.',
    longDescription: 'Quantum Analytics needed a powerful tool to help their clients make sense of complex data. We built a custom web application with interactive charts, filterable tables, and a secure user authentication system. The dashboard is built with React, D3.js, and a Node.js backend, providing a robust and scalable solution for their data analysis needs.',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    tags: ['React', 'D3.js', 'Node.js', 'Data Visualization'],
    status: 'published',
  },
  {
    id: '3',
    slug: 'e-com-store',
    title: 'E-Com Store',
    category: 'Branding',
    description: 'A comprehensive branding and identity project for a new e-commerce startup, including logo design, color palette, and style guide.',
    longDescription: 'We worked closely with the E-Com Store team to develop a brand identity that would resonate with their target audience. The process included market research, mood boarding, and multiple design iterations. The final result is a vibrant and memorable brand that sets them apart from the competition.',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    tags: ['Branding', 'Logo Design', 'Illustration', 'Marketing'],
    status: 'published',
  },
  {
    id: '4',
    slug: 'future-tech-app',
    title: 'FutureTech App',
    category: 'Web Development',
    description: 'A mobile-first web application for a tech conference, featuring schedules, speaker bios, and interactive maps.',
    longDescription: 'The FutureTech conference needed a digital companion for its attendees. We designed and built a progressive web app (PWA) that works seamlessly on all devices. Features include personalized schedules, real-time notifications, and networking tools. The app was a huge success, with over 90% of attendees using it throughout the event.',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    tags: ['PWA', 'React', 'Firebase', 'Mobile'],
    status: 'draft',
  },
];

export const featuredPortfolio: PortfolioItem[] = portfolioItems.slice(0, 3);

export const testimonials: Testimonial[] = [
    {
        name: 'Sarah Johnson',
        title: 'CEO, Innovate Corp.',
        quote: 'AgencyFlow transformed our online presence. Their attention to detail and creative vision are second to none. The new website has been a game-changer for our business.',
        avatarUrl: 'https://picsum.photos/100/100?random=5',
    },
    {
        name: 'Michael Chen',
        title: 'Founder, Quantum Analytics',
        quote: 'Working with this team was a fantastic experience. They understood our complex requirements and delivered a product that exceeded our expectations. Highly recommended!',
        avatarUrl: 'https://picsum.photos/100/100?random=6',
    },
    {
        name: 'Jessica Williams',
        title: 'Marketing Director, E-Com Store',
        quote: 'The branding they created for us is simply perfect. It captures our essence and has been incredibly well-received by our customers. Their creativity is off the charts.',
        avatarUrl: 'https://picsum.photos/100/100?random=7',
    }
];
