
'use client';

import { useState, useRef } from 'react';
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
import { PlusCircle, Upload } from 'lucide-react';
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
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        toast({
            title: 'Invalid File Type',
            description: 'Please select an image file.',
            variant: 'destructive',
        });
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const result = e.target?.result as string;
        const newImage: MediaItem = { url: result, alt: file.name };
        setAllImages([newImage, ...allImages]);
        toast({
            title: 'Image Uploaded',
            description: `${file.name} has been added to the library.`,
        });
    };
    reader.readAsDataURL(file);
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
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                        <Upload className="mr-2 h-4 w-4" /> Upload from Desktop
                    </Button>
                     <Input 
                        ref={fileInputRef}
                        type="file" 
                        className="hidden"
                        accept="image/*" 
                        onChange={handleFileChange}
                    />
                    <Input 
                        placeholder="Or add by URL..." 
                        value={newImageUrl} 
                        onChange={(e) => setNewImageUrl(e.target.value)}
                    />
                    <Button onClick={handleAddByUrl}><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                </div>
                <ScrollArea className="h-[55vh] border rounded-md">
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 p-4">
                    {allImages.map((image, index) => (
                        <div
                        key={`${image.url}-${index}`}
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
                    <div className='flex items-center justify-center h-full text-muted-foreground bg-secondary rounded-md p-4 text-center'>
                        <p>Select an image to see details or upload a new one.</p>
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
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        toast({
            title: 'Invalid File Type',
            description: 'Please select an image file.',
            variant: 'destructive',
        });
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const result = e.target?.result as string;
        const newImage: MediaItem = { url: result, alt: file.name };
        setAllImages([newImage, ...allImages]);
        toast({
            title: 'Image Uploaded',
            description: `${file.name} has been added to the library. Note: This is a local preview and is not saved on a server.`,
        });
    };
    reader.readAsDataURL(file);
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
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <Input 
                        placeholder="Search by alt text or URL..."
                        className="max-w-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                     <div className="flex gap-2 w-full md:w-auto">
                        <Button variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                           <Upload className="mr-2 h-4 w-4" /> Upload
                        </Button>
                        <Input 
                            ref={fileInputRef}
                            type="file" 
                            className="hidden"
                            accept="image/*" 
                            onChange={handleFileChange}
                        />
                        <Input 
                            placeholder="Or add by URL..." 
                            value={newImageUrl} 
                            onChange={(e) => setNewImageUrl(e.target.value)}
                            className="w-full"
                        />
                        <Button onClick={handleAddByUrl}><PlusCircle className="mr-2 h-4 w-4" /> Add</Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[65vh]">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-4">
                        {filteredImages.map((image, index) => (
                            <div key={`${image.url}-${index}`} className="group relative aspect-square rounded-md overflow-hidden border">
                                <Image
                                    src={image.url}
                                    alt={image.alt}
                                    fill
                                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 20vw, 15vw"
                                    className="object-cover transition-transform group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                                    <p className="text-white text-xs font-semibold truncate" title={image.alt}>{image.alt}</p>
                                    <div className="flex gap-1 mt-1">
                                      <Button size="sm" variant="secondary" className="h-7 w-full" onClick={() => handleCopyUrl(image.url)}>Copy URL</Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                         {filteredImages.length === 0 && (
                            <div className="col-span-full text-center text-muted-foreground py-10">
                                No images found. Try a different search or upload a new image.
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    </div>
  );
}
    