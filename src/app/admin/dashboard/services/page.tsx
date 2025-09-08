import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { services } from '@/lib/data';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';


export default function ServicesManagementPage() {
  return (
    <>
      <div className="flex items-center">
        <div className="flex-1">
            <h1 className="font-semibold text-3xl font-headline">Services</h1>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Manage Services</CardTitle>
          <CardDescription>
            Here you can edit and toggle the visibility of your services.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-center">Visibility</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service.title}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <service.icon className="h-5 w-5 text-muted-foreground" />
                    {service.title}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm max-w-sm truncate">{service.description}</TableCell>
                   <TableCell className="text-center">
                     <Badge variant={true ? 'default' : 'secondary'}>
                        Visible
                     </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/dashboard/services/${encodeURIComponent(service.title)}/edit`}>Edit</Link>
                    </Button>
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
