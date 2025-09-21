import Image from 'next/image';
import { Section } from '@/components/ui/section';
import { SectionTitle } from '@/components/ui/section-heading';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-photo');

  const skills = ['Graphic Design', 'Video Editing', 'Content Writing', 'HTML', 'CSS', 'JavaScript', 'Python', 'Machine Learning', 'Vibecoding'];
  const tools = ['Canva', 'OBS Studio', 'Firebase Studio', 'VSCode', 'Git & GitHub', 'Google Colab', 'Jupyter Notebook', 'Kaggle Notebook', 'Chrome DevTools', 'Clipchamp'];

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
            I'm a technology enthusiast and creative thinker in Class 11 (CBSE). My journey in tech started with a passion for graphic design and has since grown into a love for building web applications and exploring the frontiers of Artificial Intelligence.
          </p>
          <p className="mt-4 text-muted-foreground">
            Beyond coding, I have a keen eye for visual storytelling, which I express through video editing and content writing. I enjoy blending technical skills with creative-endavours to produce work that is both functional and beautiful.
          </p>
          <h3 className="mt-8 text-xl font-semibold">My Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {skills.map(skill => (
              <div key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {skill}
              </div>
            ))}
          </div>
          <h3 className="mt-8 text-xl font-semibold">Tools I Use</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {tools.map(tool => (
              <div key={tool} className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
