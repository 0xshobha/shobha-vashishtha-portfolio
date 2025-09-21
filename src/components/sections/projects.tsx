import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Section } from '@/components/ui/section';
import { SectionTitle, SectionSubtitle } from '@/components/ui/section-heading';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const projects = [
  {
    id: 'project-1',
    title: 'Graphic Design',
    description: 'A collection of my design work, showcasing my skills in creating visually appealing graphics using tools like Canva.',
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: 'project-2',
    title: 'Python Scripts',
    description: 'A variety of Python scripts for automation and data processing, developed in Jupyter and Kaggle notebooks.',
    githubUrl: '#',
    liveUrl: '#'
  },
  {
    id: 'project-3',
    title: 'Web Development',
    description: 'Front-end projects built using HTML, CSS, and JavaScript, showcasing my understanding of web technologies.',
    githubUrl: '#',
    liveUrl: '#'
  },
];

export default function ProjectsSection() {
  return (
    <Section id="projects" className="bg-background">
      <div className="text-center">
        <SectionTitle>Projects</SectionTitle>
        <SectionSubtitle>Here are some of the projects I've worked on, showcasing my skills in design, scripting, and web development.</SectionSubtitle>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const projectImage = PlaceHolderImages.find(p => p.id === project.id);
          return (
            <Card key={project.id} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="p-0">
                {projectImage && (
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={projectImage.imageUrl}
                      alt={projectImage.description}
                      width={600}
                      height={400}
                      className="object-cover w-full h-full"
                      data-ai-hint={projectImage.imageHint}
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="flex justify-between items-center p-6 pt-0">
                <div className="flex gap-2">
                  <Button asChild variant="outline" size="icon" aria-label="GitHub">
                    <Link href={project.githubUrl}><Github className="h-4 w-4" /></Link>
                  </Button>
                  <Button asChild variant="outline" size="icon" aria-label="Live Demo">
                    <Link href={project.liveUrl}><ExternalLink className="h-4 w-4" /></Link>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
