import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ThreeScene from "../common/3d-placeholder";

const projects = [
  {
    title: "Peciko I - Offshore Platform",
    category: "Offshore O&G",
    description: "A landmark project involving the fabrication and installation of a 5,000-ton offshore processing platform. This set a new benchmark for EPCI execution in the region's deepwater sector.",
    modelType: "knot" as const,
  },
  {
    title: "Cilacap Blue Sky Project",
    category: "Petrochemical",
    description: "Successfully executed a major upgrade for a national refinery, significantly reducing emissions and increasing clean fuel production capacity. The project was completed with a stellar safety record.",
    modelType: "icosahedron" as const,
  },
  {
    title: "Trans-Kalimantan Gas Pipeline",
    category: "Energy Infrastructure",
    description: "Engineered and constructed over 300km of critical gas pipeline through challenging terrain, connecting new energy sources to the national grid and powering regional development.",
    modelType: "cylinder" as const,
  },
   {
    title: "Batam Fabrication Yard Expansion",
    category: "Fabrication",
    description: "Expanded our state-of-the-art fabrication yard, doubling our capacity for constructing complex topside modules and jackets for the global market. Showcasing our advanced manufacturing capabilities.",
    modelType: "dodecahedron" as const,
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Our Landmark Projects
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Our portfolio showcases our commitment to engineering excellence and project delivery across diverse and challenging environments.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
             <Card key={project.title} className="overflow-hidden group transition-shadow hover:shadow-xl flex flex-col">
              <div className="relative h-64 w-full">
                 <ThreeScene modelType={project.modelType} />
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{project.description}</p>
              </CardContent>
              <CardFooter>
                <Badge variant="secondary">{project.category}</Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
