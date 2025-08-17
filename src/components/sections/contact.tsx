import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Building, Factory, Clock } from "lucide-react";
import ThreeScene from "../common/3d-placeholder";

export default function ContactSection() {
  return (
    <section id="contact" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Connect With Our Team
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Whether you have a project proposal, a media inquiry, or want to explore career opportunities, we are ready to assist you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Card className="p-6 lg:p-8">
            <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input placeholder="Your Name" />
                  <Input type="email" placeholder="Your Email" />
                </div>
                <Input placeholder="Subject" />
                <Textarea placeholder="Your Message" rows={5} />
                <Button type="submit" className="w-full">Submit</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-8">
             <h3 className="text-2xl font-bold">Contact Information</h3>
             <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <Building className="h-6 w-6 text-primary mt-1"/>
                    <div>
                        <p className="font-semibold">Head Office</p>
                        <p className="text-muted-foreground">Jl. Jenderal Sudirman Kav. 52-53, Jakarta, Indonesia</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Factory className="h-6 w-6 text-primary mt-1"/>
                    <div>
                        <p className="font-semibold">Fabrication Yard</p>
                        <p className="text-muted-foreground">Jl. Raya Pelabuhan, Batam, Kepulauan Riau, Indonesia</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-primary mt-1"/>
                    <div>
                        <p className="font-semibold">General Inquiries</p>
                        <p className="text-muted-foreground">info@meindo.com</p>
                        <p className="font-semibold mt-2">Career Opportunities</p>
                        <p className="text-muted-foreground">careers@meindo.com</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-primary mt-1"/>
                    <div>
                        <p className="font-semibold">Phone</p>
                        <p className="text-muted-foreground">+62 21 1234 5678</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <Clock className="h-6 w-6 text-primary mt-1"/>
                    <div>
                        <p className="font-semibold">Operating Hours</p>
                        <p className="text-muted-foreground">Monday - Friday: 08:00 - 17:00 (WIB)</p>
                    </div>
                </div>
             </div>
             <div className="mt-8">
                <ThreeScene modelType="knot"/>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
