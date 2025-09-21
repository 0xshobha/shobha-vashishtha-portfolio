import Image from 'next/image';
import { Section } from '@/components/ui/section';
import { SectionTitle } from '@/components/ui/section-heading';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-photo');

  const skills = ['Python', 'JavaScript', 'React', 'Next.js', 'Node.js', 'AI/ML', 'TensorFlow', 'Adobe Premiere Pro', 'After Effects'];

  return (
    <Section id="about" className="bg-secondary/50">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 items-center">
        <div className="relative w-full max-w-md mx-auto">
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={600}
              height={800}
              className="rounded-lg object-cover shadow-xl"
              data-ai-hint={aboutImage.imageHint}
            />
          )}
        </div>
        <div>
          <SectionTitle>About Me</SectionTitle>
          <p className="mt-4 text-muted-foreground">
            I'm a technology enthusiast and creative thinker currently pursuing my B.Tech degree. My journey in tech started with a simple "Hello, World!" in Python and has since grown into a passion for building meaningful applications and exploring the frontiers of Artificial Intelligence.
          </p>
          <p className="mt-4 text-muted-foreground">
            Beyond coding, I have a keen eye for visual storytelling, which I express through video editing. I enjoy blending technical skills with creative-endavours to produce work that is both functional and beautiful.
          </p>
          <h3 className="mt-8 text-xl font-semibold">My Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map(skill => (
              <div key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
