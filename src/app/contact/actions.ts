'use server';

import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  subject: z.string().min(5, { message: 'Subject must be at least 5 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export async function submitInquiry(
  prevState: { message: string; success: boolean },
  formData: FormData
) {
  const parsed = formSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!parsed.success) {
    // This is a simplified error handling. In a real app, you might map errors to fields.
    const errorMessage = parsed.error.errors.map((e) => e.message).join(', ');
    return { message: errorMessage, success: false };
  }

  const data = parsed.data;

  // Simulate saving to Firestore
  console.log('New inquiry received:', data);
  // In a real app, you would use the Firebase Admin SDK here to save the data.
  // e.g., await db.collection('inquiries').add(data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { message: 'Thank you for your message! We will get back to you shortly.', success: true };
}
