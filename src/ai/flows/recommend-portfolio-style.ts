'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending a portfolio style based on the user's projects and achievements.
 *
 * - recommendPortfolioStyle - A function that accepts user's project and achievement details and returns a style recommendation.
 * - RecommendPortfolioStyleInput - The input type for the recommendPortfolioStyle function.
 * - RecommendPortfolioStyleOutput - The return type for the recommendPortfolioStyle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendPortfolioStyleInputSchema = z.object({
  projects: z
    .string()
    .describe('A description of the projects the user has worked on.'),
  achievements: z
    .string()
    .describe('A description of the achievements the user has accomplished.'),
});
export type RecommendPortfolioStyleInput = z.infer<
  typeof RecommendPortfolioStyleInputSchema
>;

const RecommendPortfolioStyleOutputSchema = z.object({
  styleRecommendation: z
    .string()
    .describe('A recommendation for the portfolio style.'),
});
export type RecommendPortfolioStyleOutput = z.infer<
  typeof RecommendPortfolioStyleOutputSchema
>;

export async function recommendPortfolioStyle(
  input: RecommendPortfolioStyleInput
): Promise<RecommendPortfolioStyleOutput> {
  return recommendPortfolioStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendPortfolioStylePrompt',
  input: {schema: RecommendPortfolioStyleInputSchema},
  output: {schema: RecommendPortfolioStyleOutputSchema},
  prompt: `You are an expert portfolio style recommender. Based on the projects and achievements, recommend a portfolio style. The style recommendation should include the color palette, font recommendations, and layout suggestions. Take into account current portfolio design trends.

Projects: {{{projects}}}
Achievements: {{{achievements}}}`,
});

const recommendPortfolioStyleFlow = ai.defineFlow(
  {
    name: 'recommendPortfolioStyleFlow',
    inputSchema: RecommendPortfolioStyleInputSchema,
    outputSchema: RecommendPortfolioStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
