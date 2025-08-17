import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ThreeScene from "../common/3d-placeholder";

const jobOpenings = [
  {
    title: "Senior Project Engineer",
    location: "Jakarta, Indonesia",
    department: "Engineering",
    description: "Lead complex engineering projects from conception to completion, ensuring technical excellence and timely delivery."
  },
  {
    title: "Lead Structural Designer",
    location: "Batam, Indonesia",
    department: "Design & Fabrication",
    description: "Oversee the structural design of offshore platforms and modules, pushing the boundaries of innovation and safety."
  },
  {
    title: "HSE Officer",
    location: "Offshore - Rotational",
    department: "Health, Safety & Environment",
    description: "Champion our world-class safety culture on-site, implementing and monitoring HSE policies for all personnel."
  },
  {
    title: "Procurement Specialist",
    location: "Jakarta, Indonesia",
    department: "Supply Chain",
    description: "Manage strategic sourcing and vendor relationships to procure high-quality materials for our large-scale projects."
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex flex-col mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Build the Future With Us
              </h2>
              <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
                Be a part of a dynamic team that is a leader in the energy sector. Explore exciting career opportunities and grow with Meindo.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {jobOpenings.map((job) => (
                <Card key={job.title} className="flex flex-col">
                  <CardHeader>
                    <CardTitle>{job.title}</CardTitle>
                    <CardDescription>{job.location} | {job.department}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{job.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Apply Now</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
           <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                <ThreeScene modelType="icosahedron"/>
           </div>
        </div>
      </div>
    </section>
  );
}
