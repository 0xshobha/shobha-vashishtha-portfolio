'use client';

import { useActionState } from 'react';
import { getStyleRecommendation } from '@/app/actions';
import { Section } from '@/components/ui/section';
import { SectionTitle, SectionSubtitle } from '@/components/ui/section-heading';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SubmitButton } from '@/components/submit-button';
import { Bot, Lightbulb } from 'lucide-react';

const initialState = {
  recommendation: null,
  errors: null,
};

export default function StyleRecommenderSection() {
  const [state, formAction] = useActionState(getStyleRecommendation, initialState);

  return (
    <Section id="style-recommender" className="bg-background">
      <div className="text-center">
        <div className="inline-block rounded-lg bg-primary/10 p-3">
          <Bot className="h-8 w-8 text-primary" />
        </div>
        <SectionTitle>AI Portfolio Style Recommender</SectionTitle>
        <SectionSubtitle>
          Curious about portfolio design? Enter details about your work, and my GenAI assistant will suggest a design style tailored for you. A fun showcase of integrating AI!
        </SectionSubtitle>
      </div>

      <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Get Your Recommendation</CardTitle>
            <CardDescription>Tell the AI about your work.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projects">Your Projects</Label>
                <Textarea id="projects" name="projects" placeholder="e.g., I built a social media app with React and a machine learning model to predict stock prices..." rows={5} />
                {state?.errors?.projects && <p className="text-sm font-medium text-destructive">{state.errors.projects[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="achievements">Your Achievements</Label>
                <Textarea id="achievements" name="achievements" placeholder="e.g., Won a national hackathon, published a research paper on AI ethics, certified in cloud computing..." rows={5} />
                {state?.errors?.achievements && <p className="text-sm font-medium text-destructive">{state.errors.achievements[0]}</p>}
              </div>
              <SubmitButton>Generate Style</SubmitButton>
              {state?.errors?._form && <p className="text-sm font-medium text-destructive">{state.errors._form[0]}</p>}
            </form>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary" /> AI Suggestion</CardTitle>
            <CardDescription>Your recommended portfolio style will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            {state?.recommendation ? (
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">{state.recommendation}</div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-md border border-dashed bg-secondary/50 p-4">
                <p className="text-center text-muted-foreground">Awaiting input...</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Section>
  );
}
