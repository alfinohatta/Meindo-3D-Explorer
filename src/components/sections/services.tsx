import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DraftingCompass, ShoppingCart, Construction, Ship } from 'lucide-react';
import ThreeScene from "../common/3d-placeholder";

const services = [
  {
    icon: <DraftingCompass className="h-10 w-10 text-primary" />,
    title: "Engineering",
    description: "Innovative and robust engineering designs for complex industrial projects, from initial concept to detailed schematics."
  },
  {
    icon: <ShoppingCart className="h-10 w-10 text-primary" />,
    title: "Procurement",
    description: "Strategic sourcing and procurement of high-quality materials and equipment through a global network of trusted suppliers."
  },
  {
    icon: <Construction className="h-10 w-10 text-primary" />,
    title: "Construction",
    description: "Expert construction and fabrication services, adhering to the highest standards of safety, quality, and efficiency."
  },
  {
    icon: <Ship className="h-10 w-10 text-primary" />,
    title: "Installation",
    description: "Seamless onshore and offshore installation, commissioning, and start-up services to bring your projects to life."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Our Integrated EPCI Services
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            We provide end-to-end solutions to meet the demanding challenges of the energy industry.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
              <CardHeader>
                {service.icon}
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-16">
          <ThreeScene modelType="cube" />
        </div>
      </div>
    </section>
  );
}
