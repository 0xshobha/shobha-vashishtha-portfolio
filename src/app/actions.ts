'use server';

import { z } from 'zod';
import { recommendPortfolioStyle } from '@/ai/flows/recommend-portfolio-style';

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
