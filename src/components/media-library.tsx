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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { portfolioItems, blogPosts } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MediaItem {
  url: string;
  alt: string;
}

interface MediaLibraryProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImageSelect: (url: string, alt: string) => void;
}

export default function MediaLibrary({ open, onOpenChange, onImageSelect }: MediaLibraryProps) {
  const pImages = portfolioItems.map(item => ({url: item.imageUrl, alt: item.title}));
  const bImages = blogPosts.map(item => ({url: item.imageUrl, alt: item.imageAlt}));

  const initialImages = [...pImages, ...bImages].filter(
    (item, index, self) => index === self.findIndex(t => t.url === item.url)
  );

  const [allImages, setAllImages] = useState<MediaItem[]>(initialImages);
  const [selectedImage, setSelectedImage] = useState<MediaItem | null>(null);
  const [newImageUrl, setNewImageUrl] = useState('');
  const { toast } = useToast();

  const handleImageSelect = () => {
    if (selectedImage) {
      onImageSelect(selectedImage.url, selectedImage.alt);
      onOpenChange(false);
      setSelectedImage(null);
    }
  };
  
  const handleSelect = (image: MediaItem) => {
    setSelectedImage(image);
  }

  const handleAddByUrl = () => {
    if (!newImageUrl) return;
    // Basic URL validation
    try {
      new URL(newImageUrl);
      const newImage = { url: newImageUrl, alt: 'A newly added image' };
      setAllImages([newImage, ...allImages]);
      setNewImageUrl('');
      toast({
        title: 'Image Added',
        description: 'The image has been added from the URL.',
      });
    } catch (error) {
       toast({
        title: 'Invalid URL',
        description: 'Please enter a valid image URL.',
        variant: 'destructive',
      });
    }
  };


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Media Library</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-[2fr_1fr] gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex gap-2">
                    <Input 
                        placeholder="https://example.com/image.png" 
                        value={newImageUrl} 
                        onChange={(e) => setNewImageUrl(e.target.value)}
                    />
                    <Button onClick={handleAddByUrl}><PlusCircle className="mr-2 h-4 w-4" /> Add by URL</Button>
                </div>
                <ScrollArea className="h-[55vh] border rounded-md">
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 p-4">
                    {allImages.map((image) => (
                        <div
                        key={image.url}
                        className={cn(
                            'relative aspect-square cursor-pointer rounded-md overflow-hidden ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                            selectedImage?.url === image.url && 'ring-2 ring-primary ring-offset-2'
                        )}
                        onClick={() => handleSelect(image)}
                        >
                        <Image
                            src={image.url}
                            alt="Media library image"
                            fill
                            className="object-cover transition-transform hover:scale-105"
                        />
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </div>
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Image Details</h3>
                {selectedImage ? (
                    <div className='space-y-4'>
                        <Image src={selectedImage.url} alt={selectedImage.alt} width={300} height={200} className="rounded-md object-cover w-full aspect-video" />
                        <div>
                            <Label htmlFor="altText">Alt Text</Label>
                            <Input 
                              id="altText" 
                              value={selectedImage.alt} 
                              onChange={(e) => setSelectedImage({...selectedImage, alt: e.target.value})} 
                              placeholder="Descriptive alt text" 
                            />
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
