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
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

const formSchema = z.object({
  logoUrl: z.string().url({ message: 'Please enter a valid image URL.' }).optional().or(z.literal('')),
});

type FormData = z.infer<typeof formSchema>;


export default function SettingsPage() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logoUrl: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);

    toast({
      title: 'Settings saved!',
      description: 'Your changes have been saved successfully.',
    });
    // In a real app, you might want to refresh the page or update state
    // router.refresh();
  };

  return (
    <div>
        <h1 className="font-semibold text-3xl font-headline mb-6">Settings</h1>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Branding</CardTitle>
                    <CardDescription>Customize the look and feel of your website.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <FormField
                        control={form.control}
                        name="logoUrl"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Logo URL</FormLabel>
                            <FormControl>
                                <Input placeholder="https://example.com/logo.png" {...field} />
                            </FormControl>
                            <FormDescription>
                                Paste the URL of your logo image. Recommended size: 128x128 pixels.
                            </FormDescription>
                             {field.value && (
                                <div className="mt-4">
                                     <p className="text-sm font-medium mb-2">Logo Preview:</p>
                                     <Image src={field.value} alt="Logo Preview" width={128} height={128} className="mt-2 rounded-md object-contain border p-2"/>
                                </div>
                            )}
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Saving...' : 'Save Settings'}
            </Button>
        </form>
        </Form>
    </div>
  );
}
