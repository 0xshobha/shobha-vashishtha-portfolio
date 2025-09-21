'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-photo');

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section id="home" className="w-full pt-20 pb-16 md:pt-32 md:pb-24 bg-secondary/50">
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I'm <span className="text-primary">Shobha Vashishtha</span>
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted-foreground md:text-xl">
            A Class 11 student passionate about graphic design, video editing, content writing, programming, and machine learning. Welcome to my digital space.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <a href="#projects" onClick={(e) => handleScrollTo(e, '#projects')}>View My Work</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')}>Contact Me</a>
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-64 h-64 md:w-96 md:h-96">
          {profileImage && (
            <Image
              src={profileImage.imageUrl}
              alt={profileImage.description}
              width={400}
              height={400}
              className="rounded-full object-cover shadow-lg border-8 border-background"
              priority
              data-ai-hint={profileImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
