import type { PortfolioItem, Service, Testimonial, ClientLogo, TeamMember, ProcessStep, FAQ, BlogPost } from '@/lib/types';
import { Code, Megaphone, Paintbrush, Bot, BarChart, ShieldCheck } from 'lucide-react';

export const services: Service[] = [
  {
    title: 'Web Design',
    description: 'We create stunning, user-friendly websites that are tailored to your brand and business goals.',
    icon: Paintbrush,
    details: 'Our design process is collaborative and iterative. We start with understanding your brand and audience to create wireframes and mockups that align with your vision. We focus on creating intuitive user experiences (UX) and beautiful user interfaces (UI) that are both aesthetically pleasing and functional.'
  },
  {
    title: 'Web Development',
    description: 'Our team builds fast, scalable, and secure web applications using the latest technologies.',
    icon: Code,
    details: 'We specialize in modern web technologies like Next.js, React, and Node.js. Whether you need a simple marketing site or a complex web application with a custom backend, our development team has the expertise to deliver high-quality, performant, and maintainable code.'
  },
  {
    title: 'Digital Marketing',
    description: 'We help you reach your target audience and grow your business through effective digital marketing strategies.',
    icon: Megaphone,
    details: 'Our digital marketing services include Search Engine Optimization (SEO), Pay-Per-Click (PPC) advertising, social media marketing, and content strategy. We create data-driven campaigns designed to increase your online visibility, drive traffic, and generate leads.'
  },
  {
    title: 'Branding',
    description: 'We build strong, memorable brands that connect with your audience and set you apart from the competition.',
    icon: Paintbrush,
    details: "A strong brand is more than just a logo. We help you develop a complete brand identity, including your mission, vision, voice, and visual style. From logo design to comprehensive brand guidelines, we'll equip you with the tools to maintain a consistent and powerful brand presence."
  },
  {
    title: 'AI Integration',
    description: 'Leverage the power of artificial intelligence to automate tasks, gain insights, and create innovative features.',
    icon: Bot,
    details: "We can integrate cutting-edge AI models into your products and workflows. From intelligent chatbots and content generation to data analysis and predictive modeling, we'll help you unlock the potential of AI to enhance your business operations and customer experiences."
  },
  {
    title: 'Analytics & SEO',
    description: 'Make data-driven decisions and climb search rankings with our analytics and SEO expertise.',
    icon: BarChart,
    details: 'Understand your users and improve your online visibility. We set up advanced analytics to track key metrics and provide actionable insights. Our SEO strategies are designed to improve your search engine rankings, drive organic traffic, and put you ahead of the competition.'
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    slug: 'innovate-corp',
    title: 'Innovate Corp.',
    category: 'Web Design',
    description: 'A complete redesign of the Innovate Corp. marketing website to improve user engagement and lead generation.',
    longDescription: "The goal was to create a modern and professional website that would reflect Innovate Corp's brand values. We focused on a clean layout, intuitive navigation, and compelling calls-to-action. The new design resulted in a 40% increase in user engagement and a 25% increase in lead conversions. The tech stack included Next.js, TypeScript, and Tailwind CSS for a high-performance and maintainable codebase.",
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
    description: 'A comprehensive branding and identity project for a new e-commerce startup.',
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
  {
    id: '5',
    slug: 'health-ai-platform',
    title: 'Health AI Platform',
    category: 'AI Integration',
    description: 'An AI-powered platform for personalized health recommendations.',
    longDescription: 'This platform uses machine learning to analyze user health data and provide personalized fitness and nutrition plans. We integrated a generative AI model to create customized workout descriptions and meal suggestions. The project involved complex data handling and a focus on user privacy and security.',
    imageUrl: 'https://picsum.photos/800/600?random=8',
    tags: ['AI', 'Machine Learning', 'Next.js', 'Python'],
    status: 'published',
  },
  {
    id: '6',
    slug: 'travel-co-seo',
    title: 'TravelCo SEO Overhaul',
    category: 'Analytics & SEO',
    description: 'A complete SEO and content strategy overhaul for a major travel booking website.',
    longDescription: "TravelCo was facing declining organic traffic. We conducted a thorough technical SEO audit, keyword research, and competitor analysis. Based on our findings, we developed a content strategy and implemented on-page and off-page SEO optimizations. Within six months, organic traffic increased by 150%, and the site ranked on the first page for several high-value keywords.",
    imageUrl: 'https://picsum.photos/800/600?random=9',
    tags: ['SEO', 'Content Strategy', 'Analytics', 'Marketing'],
    status: 'published',
  },
];

export const featuredPortfolio: PortfolioItem[] = portfolioItems.filter(p => p.status === 'published').slice(0, 3);

export const testimonials: Testimonial[] = [
    {
        name: 'Sarah Johnson',
        title: 'CEO, Innovate Corp.',
        quote: 'Growth Meta transformed our online presence. Their attention to detail and creative vision are second to none. The new website has been a game-changer for our business.',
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

export const clientLogos: ClientLogo[] = [
    { src: 'https://picsum.photos/140/30?grayscale&random=10', alt: 'Client Logo 1', width: 140, height: 30 },
    { src: 'https://picsum.photos/140/30?grayscale&random=11', alt: 'Client Logo 2', width: 140, height: 30 },
    { src: 'https://picsum.photos/140/30?grayscale&random=12', alt: 'Client Logo 3', width: 140, height: 30 },
    { src: 'https://picsum.photos/140/30?grayscale&random=13', alt: 'Client Logo 4', width: 140, height: 30 },
    { src: 'https://picsum.photos/140/30?grayscale&random=14', alt: 'Client Logo 5', width: 140, height: 30 },
    { src: 'https://picsum.photos/140/30?grayscale&random=15', alt: 'Client Logo 6', width: 140, height: 30 },
];

export const teamMembers: TeamMember[] = [
    {
        name: 'John Doe',
        role: 'Lead Developer',
        avatarUrl: 'https://picsum.photos/200/200?random=20',
        bio: 'John is a passionate developer with over 10 years of experience in building scalable and robust web applications.'
    },
    {
        name: 'Jane Smith',
        role: 'Creative Director',
        avatarUrl: 'https://picsum.photos/200/200?random=21',
        bio: 'Jane leads our creative team with a keen eye for design and a passion for creating beautiful and intuitive user experiences.'
    },
    {
        name: 'Mike Johnson',
        role: 'Marketing Strategist',
        avatarUrl: 'https://picsum.photos/200/200?random=22',
        bio: 'Mike is a data-driven marketer who excels at creating strategies that drive growth and engagement for our clients.'
    },
    {
        name: 'Emily White',
        role: 'Project Manager',
        avatarUrl: 'https://picsum.photos/200/200?random=23',
        bio: 'Emily ensures our projects run smoothly from start to finish, keeping everything on time and on budget.'
    }
];

export const processSteps: ProcessStep[] = [
    {
        step: 1,
        title: 'Discovery & Strategy',
        description: "We start by diving deep into your business, goals, and target audience. This phase is all about listening and planning. We define the project scope, create a strategic roadmap, and align on the key performance indicators (KPIs) for success."
    },
    {
        step: 2,
        title: 'Design & Prototyping',
        description: "Next, our creative team gets to work. We translate the strategy into wireframes, mockups, and interactive prototypes. You'll get a clear vision of the final product, and we'll refine the design based on your feedback until it's perfect."
    },
    {
        step: 3,
        title: 'Development & Implementation',
        description: "With the design approved, our developers bring it to life, writing clean, efficient, and scalable code. We follow best practices to build a high-quality product, and you'll be kept in the loop with regular progress updates."
    },
    {
        step: 4,
        title: 'Testing & Quality Assurance',
        description: "We're obsessed with quality. Our QA team rigorously tests the project across different devices and browsers to ensure it's bug-free, performant, and secure. We do not launch until we're confident it meets our high standards."
    },
    {
        step: 5,
        title: 'Launch & Optimization',
        description: "Go-live is just the beginning. We manage the deployment process to ensure a smooth launch. Post-launch, we monitor performance, analyze data, and provide ongoing support and optimization to ensure your continued success."
    }
];

export const faqs: FAQ[] = [
  {
    question: "What types of services do you offer?",
    answer: "We offer a comprehensive suite of digital services, including custom web design and development, branding, digital marketing (SEO, PPC, social media), and AI integration. Our goal is to be your one-stop shop for digital excellence."
  },
  {
    question: "How long does a typical website project take?",
    answer: "The timeline for a website project varies depending on its complexity. A basic marketing site might take 4-6 weeks, while a complex web application could take 3-6 months or more. We establish a detailed timeline during the initial discovery phase."
  },
  {
    question: "How much does a new website cost?",
    answer: "The cost is also dependent on the project's scope. We provide custom quotes after our initial consultation and discovery phase. We offer flexible pricing models to accommodate different budgets and needs, from startups to enterprise-level clients."
  },
  {
    question: "Will my website be mobile-friendly?",
    answer: "Absolutely. Every website we build is fully responsive, meaning it will look and function perfectly on all devices, including desktops, tablets, and smartphones. A mobile-first approach is a core part of our design and development process."
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer: "Yes, we offer ongoing support and maintenance packages to ensure your website remains secure, up-to-date, and performant. We believe in building long-term partnerships with our clients to support their continued growth."
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'ultimate-guide-to-seo',
    title: 'The Ultimate Guide to SEO in 2024',
    content: 'This is placeholder content for the ultimate guide to SEO. ## H2 Heading \n\n - List item 1 \n - List item 2',
    author: 'John Doe',
    publishDate: '2024-08-15T10:00:00Z',
    status: 'published',
    imageUrl: 'https://picsum.photos/1200/800?random=30',
    imageAlt: 'A diagram explaining SEO concepts',
    seoTitle: 'The Ultimate Guide to SEO in 2024 | Growth Meta',
    metaDescription: 'Master SEO in 2024 with our comprehensive guide. Learn about keyword research, on-page optimization, link building, and more.',
  },
  {
    id: '2',
    slug: 'power-of-programmatic-ads',
    title: 'Unlocking the Power of Programmatic Advertising',
    content: 'This is placeholder content for a post on programmatic advertising. ## H2 Heading \n\n - List item 1 \n - List item 2',
    author: 'Jane Smith',
    publishDate: '2024-08-20T14:00:00Z',
    status: 'published',
    imageUrl: 'https://picsum.photos/1200/800?random=31',
    imageAlt: 'An abstract image representing digital advertising networks',
    seoTitle: 'Programmatic Advertising Guide | Growth Meta',
    metaDescription: 'Learn how programmatic advertising can automate your ad buying and reach your target audience more effectively.',
  },
  {
    id: '3',
    slug: 'crafting-brand-identity',
    title: 'Crafting a Brand Identity That Resonates',
    content: 'This is placeholder content for a post on branding. ## H2 Heading \n\n - List item 1 \n - List item 2',
    author: 'Jane Smith',
    publishDate: '2024-09-01T11:00:00Z',
    status: 'draft',
    imageUrl: 'https://picsum.photos/1200/800?random=32',
    imageAlt: 'A mood board with various brand identity elements like colors and logos',
    seoTitle: 'How to Craft a Brand Identity | Growth Meta',
    metaDescription: 'A step-by-step guide to building a strong brand identity that connects with your audience and builds lasting loyalty.',
  }
];