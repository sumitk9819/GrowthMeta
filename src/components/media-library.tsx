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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface MediaItem {
  url: string;
  alt: string;
}

interface MediaLibraryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImageSelect: (url: string, alt: string) => void;
}

export function MediaLibraryDialog({ open, onOpenChange, onImageSelect }: MediaLibraryDialogProps) {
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
                         <div>
                            <Label htmlFor="imageUrl">URL</Label>
                            <Input id="imageUrl" value={selectedImage.url} readOnly />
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

export function MediaLibrary() {
  const pImages = portfolioItems.map(item => ({url: item.imageUrl, alt: item.title}));
  const bImages = blogPosts.map(item => ({url: item.imageUrl, alt: item.imageAlt}));

  const initialImages = [...pImages, ...bImages].filter(
    (item, index, self) => index === self.findIndex(t => t.url === item.url)
  );

  const [allImages, setAllImages] = useState<MediaItem[]>(initialImages);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const handleAddByUrl = () => {
    if (!newImageUrl) return;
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

  const filteredImages = allImages.filter(image => 
    image.alt.toLowerCase().includes(searchTerm.toLowerCase()) || 
    image.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast({
        title: 'URL Copied!',
        description: 'The image URL has been copied to your clipboard.',
    });
  }

  return (
    <div className="space-y-6">
        <div className="flex items-center">
            <div className="flex-1">
                <h1 className="font-semibold text-3xl font-headline">Media Library</h1>
                <p className="text-muted-foreground">Browse and manage your website's images.</p>
            </div>
        </div>
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <Input 
                        placeholder="Search by alt text or URL..."
                        className="max-w-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                     <div className="flex gap-2">
                        <Input 
                            placeholder="https://example.com/image.png" 
                            value={newImageUrl} 
                            onChange={(e) => setNewImageUrl(e.target.value)}
                            className="w-auto"
                        />
                        <Button onClick={handleAddByUrl}><PlusCircle className="mr-2 h-4 w-4" /> Add by URL</Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[65vh]">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-4">
                        {filteredImages.map((image) => (
                            <div key={image.url} className="group relative aspect-square rounded-md overflow-hidden border">
                                <Image
                                    src={image.url}
                                    alt={image.alt}
                                    fill
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 20vw, 15vw"
                                    className="object-cover transition-transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                                    <p className="text-white text-xs font-semibold truncate" title={image.alt}>{image.alt}</p>
                                    <Button size="sm" variant="secondary" className="h-7 mt-1 w-full" onClick={() => handleCopyUrl(image.url)}>Copy URL</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    </div>
  );
}
