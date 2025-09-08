'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from './ui/dialog';
import { portfolioItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';

interface MediaLibraryProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImageSelect: (url: string) => void;
}

export default function MediaLibrary({ open, onOpenChange, onImageSelect }: MediaLibraryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const images = portfolioItems.map(item => item.imageUrl);
  const blogImages = blogPosts.map(item => item.imageUrl);
  const allImages = [...new Set([...images, ...blogImages])];


  const handleImageSelect = () => {
    if (selectedImage) {
      onImageSelect(selectedImage);
      onOpenChange(false);
      setSelectedImage(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Media Library</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh]">
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
            {allImages.map((imageUrl) => (
                <div
                key={imageUrl}
                className={cn(
                    'relative aspect-square cursor-pointer rounded-md overflow-hidden ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                    selectedImage === imageUrl && 'ring-2 ring-primary ring-offset-2'
                )}
                onClick={() => setSelectedImage(imageUrl)}
                >
                <Image
                    src={imageUrl}
                    alt="Media library image"
                    fill
                    className="object-cover transition-transform hover:scale-105"
                />
                </div>
            ))}
            </div>
        </ScrollArea>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary">
                    Cancel
                </Button>
            </DialogClose>
          <Button onClick={handleImageSelect} disabled={!selectedImage}>
            Insert Image
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Add blogPosts data to be accessible in the component
import { blogPosts } from '@/lib/data';
