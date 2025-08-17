import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import ThreeScene from "../common/3d-placeholder";

const pricingTiers = [
  {
    title: "Consultation & Feasibility",
    price: "Custom",
    description: "For initial project planning and assessment.",
    features: [
      "Technical Feasibility Studies",
      "Conceptual Design",
      "Budgetary Costing",
      "Risk Assessment"
    ]
  },
  {
    title: "Full EPCI Solution",
    price: "Project-Based",
    description: "Our flagship end-to-end integrated service.",
    features: [
      "All Consultation Features",
      "Detailed Engineering",
      "Global Procurement",
      "Construction & Installation"
    ]
  },
  {
    title: "Specialized Services",
    price: "Flexible",
    description: "Select specific services to meet your needs.",
    features: [
      "Module Fabrication",
      "Pipeline Installation",
      "Project Management",
      "Maintenance & Support"
    ]
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Flexible Engagement Models
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            We offer adaptable pricing structures to align with your project's scope and budget.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <Card key={tier.title} className="flex flex-col">
              <CardHeader>
                <CardTitle>{tier.title}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="text-4xl font-bold pt-4">{tier.price}</div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Get a Quote</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-16">
          <h3 className="text-2xl font-bold tracking-tighter text-center mb-8 font-headline">Our Process in 3D</h3>
          <ThreeScene modelType="dodecahedron" />
        </div>
      </div>
    </section>
  );
}
