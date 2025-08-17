import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Ticket } from "lucide-react";
import ThreeScene from "../common/3d-placeholder";

const events = [
  {
    title: "Indonesia Energy & Engineering Expo 2024",
    date: "October 15-17, 2024",
    location: "Jakarta International Expo",
    description: "Discover our latest innovations in sustainable EPCI solutions and digital project management. Visit our interactive booth at Hall B, #123 to see live demos.",
    modelType: "dodecahedron" as const,
  },
  {
    title: "Webinar: Digital Twins in Offshore Operations",
    date: "November 5, 2024",
    location: "Online",
    description: "Our Lead Engineer hosts a deep-dive session on leveraging digital twin technology to enhance safety and efficiency in offshore platform lifecycle management.",
    modelType: "icosahedron" as const,
  },
  {
    title: "Global Petrochemical Conference",
    date: "December 2-4, 2024",
    location: "Marina Bay Sands, Singapore",
    description: "As a gold sponsor, we will be presenting a keynote on the future of modular construction in the petrochemical industry. Network with our executive team.",
    modelType: "octahedron" as const,
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Industry Events & Webinars
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Connect with us at upcoming industry events and gain insights from our experts as we shape the future of energy.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col">
              <div className="relative h-64 w-full">
                <ThreeScene modelType={event.modelType} />
              </div>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription className="pt-2 flex flex-col gap-2">
                  <span className="flex items-center gap-2"><Calendar className="h-4 w-4" /> {event.date}</span>
                  <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {event.location}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  <Ticket className="mr-2 h-4 w-4" />
                  Register Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
