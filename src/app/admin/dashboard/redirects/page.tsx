'use client';

import Link from 'next/link';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

// Mock data for redirects
const initialRedirects = [
  { id: '1', from: '/old-service-page', to: '/services/new-service', type: '301' },
  { id: '2', from: '/about-us', to: '/why-us', type: '301' },
  { id: '3', from: '/promo/summer-sale', to: '/', type: '302' },
];

export default function RedirectsPage() {
  const [redirects, setRedirects] = useState(initialRedirects);
  const [newRedirect, setNewRedirect] = useState({ from: '', to: '', type: '301' });
  const { toast } = useToast();

  const handleSaveRedirect = () => {
    if (!newRedirect.from || !newRedirect.to) {
      toast({
        title: 'Error',
        description: 'Please fill in both the old and new paths.',
        variant: 'destructive',
      });
      return;
    }
    // Simulate saving the redirect
    console.log('New redirect saved:', newRedirect);
    toast({
      title: 'Redirect Saved',
      description: `Redirect from ${newRedirect.from} to ${newRedirect.to} has been created.`,
    });
    // In a real app, you would add it to the state after a successful API call.
    // For now, we'll just log it and close the dialog.
  };

  return (
    <>
      <div className="flex items-center">
        <div className="flex-1">
            <h1 className="font-semibold text-3xl font-headline">Redirects</h1>
        </div>
        <div className="ml-auto flex items-center gap-2">
            <Input placeholder="Search redirects..." className="w-64" />
             <Dialog>
                <DialogTrigger asChild>
                    <Button size="sm">
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Add Redirect
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle>Add New Redirect</DialogTitle>
                    <DialogDescription>
                        Create a new URL redirect. Click save when you're done.
                    </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="from" className="text-right">
                        Old Path
                        </Label>
                        <Input 
                          id="from" 
                          placeholder="/old/path" 
                          className="col-span-3" 
                          value={newRedirect.from}
                          onChange={(e) => setNewRedirect({ ...newRedirect, from: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="to" className="text-right">
                        New Path
                        </Label>
                        <Input 
                          id="to" 
                          placeholder="/new/path" 
                          className="col-span-3" 
                          value={newRedirect.to}
                          onChange={(e) => setNewRedirect({ ...newRedirect, to: e.target.value })}
                        />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="type" className="text-right">
                        Type
                        </Label>
                        <Select
                          value={newRedirect.type}
                          onValueChange={(value) => setNewRedirect({ ...newRedirect, type: value })}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Select redirect type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="301">301 (Permanent)</SelectItem>
                                <SelectItem value="302">302 (Temporary)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button type="submit" onClick={handleSaveRedirect}>Save Redirect</Button>
                      </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Redirects</CardTitle>
          <CardDescription>
            Here you can add, edit, and delete URL redirects. Vercel rewrites are configured in `vercel.json`.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From (Old Path)</TableHead>
                <TableHead>To (New Path)</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {redirects.map((redirect) => (
                <TableRow key={redirect.id}>
                  <TableCell className="font-mono bg-muted/50 rounded-sm p-2 text-sm">{redirect.from}</TableCell>
                   <TableCell className="font-mono bg-muted/50 rounded-sm p-2 text-sm">{redirect.to}</TableCell>
                  <TableCell>
                    <Badge variant={redirect.type === '301' ? 'default' : 'secondary'}>
                      {redirect.type === '301' ? 'Permanent' : 'Temporary'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
