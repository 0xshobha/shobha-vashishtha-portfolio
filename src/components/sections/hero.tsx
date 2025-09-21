'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Pencil } from 'lucide-react';

const PROFILE_PHOTO_STORAGE_KEY = 'profile-photo-url';

export default function HeroSection() {
  const defaultProfileImage = PlaceHolderImages.find(p => p.id === 'profile-photo');
  const [profileImageUrl, setProfileImageUrl] = useState(defaultProfileImage?.imageUrl);
  const [isMounted, setIsMounted] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const storedImageUrl = localStorage.getItem(PROFILE_PHOTO_STORAGE_KEY);
    if (storedImageUrl) {
      setProfileImageUrl(storedImageUrl);
    }
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImageUrl = reader.result as string;
        setProfileImageUrl(newImageUrl);
        localStorage.setItem(PROFILE_PHOTO_STORAGE_KEY, newImageUrl);
        setIsDialogOpen(false);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isMounted) {
    return null;
  }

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
        <div className="relative group mx-auto w-64 h-64 md:w-96 md:h-96">
          {profileImageUrl && (
            <Image
              src={profileImageUrl}
              alt={defaultProfileImage?.description || 'Profile Photo'}
              width={400}
              height={400}
              className="rounded-full object-cover shadow-lg border-8 border-background"
              priority
              data-ai-hint={defaultProfileImage?.imageHint}
            />
          )}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="absolute bottom-4 right-4 h-12 w-12 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Pencil className="h-6 w-6" />
                <span className="sr-only">Edit Profile Photo</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Profile Photo</DialogTitle>
              </DialogHeader>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="picture">Picture</Label>
                <Input id="picture" type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
