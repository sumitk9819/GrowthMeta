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
import { portfolioItems, blogPosts } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface MediaLibraryProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImageSelect: (url: string, alt: string) => void;
}

export default function MediaLibrary({ open, onOpenChange, onImageSelect }: MediaLibraryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [altText, setAltText] = useState('');

  const pImages = portfolioItems.map(item => ({url: item.imageUrl, alt: item.title}));
  const bImages = blogPosts.map(item => ({url: item.imageUrl, alt: item.imageAlt}));

  const allImages = [...pImages, ...bImages].filter(
    (item, index, self) => index === self.findIndex(t => t.url === item.url)
  );

  const handleImageSelect = () => {
    if (selectedImage) {
      onImageSelect(selectedImage, altText);
      onOpenChange(false);
      setSelectedImage(null);
      setAltText('');
    }
  };
  
  const handleSelect = (imageUrl: string, imageAlt: string) => {
    setSelectedImage(imageUrl);
    setAltText(imageAlt);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Media Library</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-[2fr_1fr] gap-8">
            <ScrollArea className="h-[60vh] border rounded-md">
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 p-4">
                {allImages.map(({url, alt}) => (
                    <div
                    key={url}
                    className={cn(
                        'relative aspect-square cursor-pointer rounded-md overflow-hidden ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                        selectedImage === url && 'ring-2 ring-primary ring-offset-2'
                    )}
                    onClick={() => handleSelect(url, alt)}
                    >
                    <Image
                        src={url}
                        alt="Media library image"
                        fill
                        className="object-cover transition-transform hover:scale-105"
                    />
                    </div>
                ))}
                </div>
            </ScrollArea>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Image Details</h3>
                {selectedImage ? (
                    <div className='space-y-4'>
                        <Image src={selectedImage} alt={altText} width={300} height={200} className="rounded-md object-cover w-full aspect-video" />
                        <div>
                            <Label htmlFor="altText">Alt Text</Label>
                            <Input id="altText" value={altText} onChange={(e) => setAltText(e.target.value)} placeholder="Descriptive alt text" />
                        </div>
                    </div>
                ) : (
                    <div className='flex items-center justify-center h-full text-muted-foreground bg-secondary rounded-md'>
                        <p>Select an image to see details.</p>
                    </div>
                )}
            </div>
        </div>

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
