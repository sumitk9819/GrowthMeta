'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';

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
import type { PortfolioItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { Switch } from './ui/switch';

const formSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  category: z.string().min(2, { message: 'Category is required.' }),
  description: z.string().min(10, { message: 'Short description is required.' }),
  longDescription: z.string().min(20, { message: 'Long description is required.' }),
  status: z.enum(['draft', 'published']),
  imageUrl: z.string().url({ message: 'Please enter a valid image URL.' }),
});

type FormData = z.infer<typeof formSchema>;

interface PortfolioFormProps {
  initialData?: PortfolioItem;
}

export default function PortfolioForm({ initialData }: PortfolioFormProps) {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title ?? '',
      category: initialData?.category ?? '',
      description: initialData?.description ?? '',
      longDescription: initialData?.longDescription ?? '',
      status: initialData?.status ?? 'draft',
      imageUrl: initialData?.imageUrl ?? 'https://picsum.photos/800/600',
    },
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);

    toast({
      title: `Portfolio item ${initialData ? 'updated' : 'created'}!`,
      description: `"${data.title}" has been saved successfully.`,
    });
    router.push('/admin/dashboard/portfolio');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 auto-rows-max items-start lg:grid-cols-3">
        <div className="grid gap-6 lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl>
                            <Input placeholder="Project Title" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Short Description</FormLabel>
                            <FormControl>
                            <Textarea placeholder="A brief summary of the project." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="longDescription"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Case Study</FormLabel>
                            <FormControl>
                            <Textarea placeholder="Detailed description of the project, process, and outcomes." rows={8} {...field} />
                            </FormControl>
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
                                <FormDescription>Make this project visible on the public website.</FormDescription>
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
                    <CardTitle>Project Attributes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                     <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Web Design">Web Design</SelectItem>
                                <SelectItem value="Web Development">Web Development</SelectItem>
                                <SelectItem value="Branding">Branding</SelectItem>
                                <SelectItem value="Marketing">Marketing</SelectItem>
                                <SelectItem value="AI Integration">AI Integration</SelectItem>
                                <SelectItem value="Analytics & SEO">Analytics & SEO</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Featured Image URL</FormLabel>
                            <FormControl>
                            <Input placeholder="https://..." {...field} />
                            </FormControl>
                            {field.value && (
                                <Image src={field.value} alt="Preview" width={200} height={150} className="mt-2 rounded-md object-cover"/>
                            )}
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </CardContent>
            </Card>
            <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Saving...' : (initialData ? 'Update Project' : 'Create Project')}
            </Button>
        </div>

      </form>
    </Form>
  );
}
