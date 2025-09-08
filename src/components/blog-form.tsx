'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import React from 'react';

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
import TiptapEditor from './tiptap-editor';

const formSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  slug: z.string().min(2, { message: 'URL slug is required.' }),
  author: z.string().min(2, { message: 'Author name is required.' }),
  content: z.string().min(10, { message: 'Post content must be at least 10 characters.' }),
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

export default function BlogForm({ initialData }: BlogFormProps) {
  const { toast } = useToast();
  const router = useRouter();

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
                    <CardDescription>Fill in the details for your blog post.</CardDescription>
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
                          <FormLabel>Content</FormLabel>
                          <FormControl>
                            <TiptapEditor
                              value={field.value}
                              onChange={field.onChange}
                              placeholder="Write your blog post here..."
                            />
                          </FormControl>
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
