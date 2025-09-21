import { Section } from '@/components/ui/section';
import { SectionTitle, SectionSubtitle } from '@/components/ui/section-heading';
import { Award, BookOpen, Code, Trophy } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';

const achievements = [
  {
    icon: <Trophy className="h-6 w-6 text-primary" />,
    date: 'Ongoing',
    title: 'Machine Learning',
    description: 'Currently learning and experimenting with various machine learning algorithms and techniques.',
  },
  {
    icon: <Award className="h-6 w-6 text-primary" />,
    date: 'Class 11',
    title: 'CBSE Board Student',
    description: 'Pursuing my higher secondary education with a focus on science and technology.',
  },
  {
    icon: <BookOpen className="h-6 w-6 text-primary" />,
    date: 'Continuous',
    title: 'Content Creator',
    description: 'Actively creating content through graphic design, video editing, and writing.',
  },
  {
    icon: <Code className="h-6 w-6 text-primary" />,
    date: 'Personal Projects',
    title: 'Developer',
    description: 'Building projects with HTML, CSS, JavaScript, and Python to solve real-world problems.',
  },
];

export default function AchievementsSection() {
  return (
    <Section id="achievements" className="bg-background">
      <div className="text-center">
        <SectionTitle>My Journey</SectionTitle>
        <SectionSubtitle>A timeline of my learning, projects, and accomplishments.</SectionSubtitle>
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
