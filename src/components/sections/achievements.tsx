import { Section } from '@/components/ui/section';
import { SectionTitle, SectionSubtitle } from '@/components/ui/section-heading';
import { Award, BookOpen, Code, Trophy } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';

const achievements = [
  {
    icon: <Trophy className="h-6 w-6 text-primary" />,
    date: 'March 2023',
    title: 'Hackathon Winner',
    description: 'First place at the Inter-University CodeFest for our project on sustainable tech solutions.',
  },
  {
    icon: <Award className="h-6 w-6 text-primary" />,
    date: 'December 2022',
    title: 'AI/ML Certification',
    description: 'Completed a certified course on Advanced Machine Learning from a renowned online platform.',
  },
  {
    icon: <BookOpen className="h-6 w-6 text-primary" />,
    date: 'May 2022',
    title: 'Top Academic Performer',
    description: "Awarded the Dean's List for outstanding academic performance in the B.Tech program.",
  },
  {
    icon: <Code className="h-6 w-6 text-primary" />,
    date: 'January 2022',
    title: 'Open Source Contributor',
    description: 'Successfully merged a significant pull request to a popular open-source web framework.',
  },
];

export default function AchievementsSection() {
  return (
    <Section id="achievements" className="bg-background">
      <div className="text-center">
        <SectionTitle>Achievements</SectionTitle>
        <SectionSubtitle>A timeline of my academic milestones, hackathon wins, and other accomplishments.</SectionSubtitle>
      </div>
      <div className="relative mt-12 max-w-4xl mx-auto">
        <div className="absolute left-0 md:left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
        {achievements.map((item, index) => (
          <div key={index} className="relative mb-8 flex items-center md:justify-between md:odd:flex-row-reverse w-full">
            <div className="hidden md:block w-5/12"></div>
            <div className="z-10 absolute md:relative left-[-23px] md:left-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 ring-8 ring-background">
              {item.icon}
            </div>
            <div className="w-full md:w-5/12 pl-16 md:pl-0">
              <Card className="shadow-lg">
                <CardHeader>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
