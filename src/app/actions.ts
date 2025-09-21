'use server';

import { z } from 'zod';
import { recommendPortfolioStyle } from '@/ai/flows/recommend-portfolio-style';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors and try again.',
    };
  }

  console.log('Contact form submitted:', validatedFields.data);

  return {
    message: 'Thank you for your message! I will get back to you soon.',
    errors: {},
  };
}

const styleRecommenderSchema = z.object({
  projects: z.string().min(10, { message: 'Please describe your projects in at least 10 characters.' }),
  achievements: z.string().min(10, { message: 'Please describe your achievements in at least 10 characters.' }),
});

export async function getStyleRecommendation(prevState: any, formData: FormData) {
  const validatedFields = styleRecommenderSchema.safeParse({
    projects: formData.get('projects'),
    achievements: formData.get('achievements'),
  });

  if (!validatedFields.success) {
    return {
      recommendation: null,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    const result = await recommendPortfolioStyle(validatedFields.data);
    return {
      recommendation: result.styleRecommendation,
      errors: null,
    };
  } catch (error) {
    console.error(error);
    return {
      recommendation: null,
      errors: { _form: ['An error occurred while generating the recommendation. Please try again.'] },
    };
  }
}
