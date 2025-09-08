'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import React, { useRef, useState } from 'react';
import { Bold, Italic, Heading2, Heading3, Link, List, Image as ImageIcon } from 'lucide-react';


import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { BlogPost } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Switch } from './ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

const formSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  slug: z.string().min(2, { message: 'URL slug is required.' }),
  author: z.string().min(2, { message: 'Author name is required.' }),
  content: z.string().min(50, { message: 'Post content must be at least 50 characters.' }),
  status: z.enum(['draft', 'published']),
  imageUrl: z.string().url({ message: 'Please enter a valid image URL.' }),
  imageAlt: z.string().min(10, { message: 'Image alt text is required (min 10 characters).' }),
  seoTitle: z.string().max(60, { message: 'SEO Title should be 60 characters or less.' }).optional().or(z.literal('')),
  metaDescription: z.string().max(160, { message: 'Meta Description should be 160 characters or less.' }).optional().or(z.literal('')),
  canonicalUrl: z.string().url({ message: 'Please enter a valid canonical URL.' }).optional().or(z.literal('')),
  schemaMarkup: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface BlogFormProps {
  initialData?: BlogPost;
}

const MediaLibrary = ({ onSelectImage, setOpen }: { onSelectImage: (url: string) => void, setOpen: (open: boolean) => void }) => {
    const images = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        url: `https://picsum.photos/400/300?random=${i + 1}`,
        alt: `Random image ${i + 1}`
    }));

    const handleSelect = (url: string) => {
        onSelectImage(url);
        setOpen(false);
    }

    return (
        <DialogContent className="max-w-4xl">
            <DialogHeader>
                <DialogTitle>Media Library</DialogTitle>
                <DialogDescription>
                    Select an image to insert into your post.
                </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 max-h-[60vh] overflow-y-auto p-4">
                {images.map(image => (
                    <div key={image.id} className="cursor-pointer group" onClick={() => handleSelect(image.url)}>
                        <Image
                            src={image.url}
                            alt={image.alt}
                            width={200}
                            height={150}
                            className="w-full h-full object-cover rounded-md transition-transform transform group-hover:scale-105"
                        />
                    </div>
                ))}
            </div>
        </DialogContent>
    );
};


const MarkdownToolbar = ({ textareaRef, onValueChange }: { textareaRef: React.RefObject<HTMLTextAreaElement>, onValueChange: (value: string) => void }) => {
    const [isMediaLibraryOpen, setMediaLibraryOpen] = useState(false);

    const insertText = (syntax: { prefix: string; suffix?: string, defaultText?: string }) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = textarea.value.substring(start, end);
        const textToInsert = syntax.defaultText || selectedText;
        const newText = `${syntax.prefix}${textToInsert}${syntax.suffix || ''}`;
        
        const updatedValue = textarea.value.substring(0, start) + newText + textarea.value.substring(end);
        onValueChange(updatedValue);

        textarea.focus();
        setTimeout(() => {
             const newCursorPos = start + syntax.prefix.length;
            textarea.setSelectionRange(newCursorPos, newCursorPos + textToInsert.length);
        }, 0);
    };

    const handleLinkInsert = () => {
        const url = prompt("Enter the URL:");
        if (url) {
            insertText({ prefix: `[`, suffix: `](${url})`, defaultText: 'link text' });
        }
    };

    const handleImageInsert = (url: string) => {
        insertText({ prefix: `![Alt text](${url})`, suffix: '' });
    }

    const toolbarButtons = [
        { icon: Heading2, tooltip: 'H2', onClick: () => insertText({ prefix: '## ', defaultText: 'Heading 2' }) },
        { icon: Heading3, tooltip: 'H3', onClick: () => insertText({ prefix: '### ', defaultText: 'Heading 3' }) },
        { icon: Bold, tooltip: 'Bold', onClick: () => insertText({ prefix: '**', suffix: '**', defaultText: 'bold text' }) },
        { icon: Italic, tooltip: 'Italic', onClick: () => insertText({ prefix: '*', suffix: '*', defaultText: 'italic text' }) },
        { icon: List, tooltip: 'Bulleted List', onClick: () => insertText({ prefix: '\n- ', defaultText: 'List item' }) },
        { icon: Link, tooltip: 'Insert Link', onClick: handleLinkInsert },
    ]

    return (
        <TooltipProvider>
            <div className="flex items-center gap-1 border-b mb-2 pb-2">
                {toolbarButtons.map(({ icon: Icon, tooltip, onClick }) => (
                     <Tooltip key={tooltip}>
                        <TooltipTrigger asChild>
                             <Button type="button" variant="outline" size="icon" className="h-8 w-8" onClick={onClick}>
                                <Icon className="h-4 w-4" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{tooltip}</p>
                        </TooltipContent>
                    </Tooltip>
                ))}
                <Dialog open={isMediaLibraryOpen} onOpenChange={setMediaLibraryOpen}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <DialogTrigger asChild>
                                <Button type="button" variant="outline" size="icon" className="h-8 w-8">
                                    <ImageIcon className="h-4 w-4" />
                                </Button>
                            </DialogTrigger>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Insert Image</p>
                        </TooltipContent>
                    </Tooltip>
                    <MediaLibrary onSelectImage={handleImageInsert} setOpen={setMediaLibraryOpen} />
                </Dialog>
            </div>
        </TooltipProvider>
    );
};

export default function BlogForm({ initialData }: BlogFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const contentRef = useRef<HTMLTextAreaElement>(null);


  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title ?? '',
      slug: initialData?.slug ?? '',
      author: initialData?.author ?? 'Growth Meta Team',
      content: initialData?.content ?? '',
      status: initialData?.status ?? 'draft',
      imageUrl: initialData?.imageUrl ?? 'https://picsum.photos/1200/800',
      imageAlt: initialData?.imageAlt ?? '',
      seoTitle: initialData?.seoTitle ?? '',
      metaDescription: initialData?.metaDescription ?? '',
      canonicalUrl: initialData?.canonicalUrl ?? '',
      schemaMarkup: initialData?.schemaMarkup ?? '',
    },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);

    toast({
      title: `Blog post ${initialData ? 'updated' : 'created'}!`,
      description: `"${data.title}" has been saved successfully.`,
    });
    router.push('/admin/dashboard/blog');
    router.refresh();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 auto-rows-max items-start lg:grid-cols-3">
        <div className="grid gap-6 lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Post Content</CardTitle>
                    <CardDescription>Fill in the details for your blog post. Use the toolbar for easy formatting.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Post Title</FormLabel>
                            <FormControl><Input placeholder="Your Amazing Blog Post Title" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Content (Markdown)</FormLabel>
                             <FormControl>
                                <div>
                                    <MarkdownToolbar textareaRef={contentRef} onValueChange={field.onChange} />
                                    <Textarea
                                        placeholder="Write your post here... Use Markdown for formatting."
                                        rows={15}
                                        {...field}
                                        ref={contentRef}
                                    />
                                </div>
                            </FormControl>
                             <FormDescription>Supports headings, lists, bold, italics, images, and links.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>On-Page SEO</CardTitle>
                    <CardDescription>Optimize this post for search engines.</CardDescription>
                </CardHeader>
                 <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="seoTitle"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>SEO Title</FormLabel>
                            <FormControl><Input placeholder="A catchy title for search results" {...field} /></FormControl>
                            <FormDescription>{field.value?.length || 0} / 60 characters</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="metaDescription"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Meta Description</FormLabel>
                            <FormControl><Textarea placeholder="A concise summary for search snippets" {...field} /></FormControl>
                             <FormDescription>{field.value?.length || 0} / 160 characters</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="canonicalUrl"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Canonical URL</FormLabel>
                            <FormControl><Input placeholder="https://example.com/original-post-url" {...field} /></FormControl>
                            <FormDescription>Optional: The original source URL for this content.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="schemaMarkup"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Schema Markup (JSON-LD)</FormLabel>
                            <FormControl><Textarea placeholder='<script type="application/ld+json">...' rows={5} {...field} /></FormControl>
                            <FormDescription>Optional: Add structured data for rich snippets.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </CardContent>
            </Card>
        </div>
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                            <div className="space-y-0.5">
                                <FormLabel className="text-base">Publish</FormLabel>
                                <FormDescription>Make this post visible on the public website.</FormDescription>
                            </div>
                            <FormControl>
                            <Switch
                                checked={field.value === 'published'}
                                onCheckedChange={(checked) => field.onChange(checked ? 'published' : 'draft')}
                            />
                            </FormControl>
                        </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Post Attributes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="slug"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>URL Slug</FormLabel>
                            <FormControl><Input placeholder="your-post-url" {...field} /></FormControl>
                            <FormDescription>The unique path for this post.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Author</FormLabel>
                            <FormControl><Input placeholder="Author's Name" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Featured Image</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Image URL</FormLabel>
                            <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                            {field.value && (
                                <div className="mt-4">
                                     <p className="text-sm font-medium mb-2">Image Preview:</p>
                                     <Image src={field.value} alt="Featured image preview" width={300} height={200} className="mt-2 rounded-md object-cover w-full aspect-video"/>
                                </div>
                            )}
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="imageAlt"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Image Alt Text</FormLabel>
                            <FormControl><Input placeholder="A descriptive caption for the image" {...field} /></FormControl>
                            <FormDescription>Important for SEO and accessibility.</FormDescription>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </CardContent>
            </Card>
            <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Saving...' : (initialData ? 'Update Post' : 'Create Post')}
            </Button>
        </div>
      </form>
    </Form>
  );
}
