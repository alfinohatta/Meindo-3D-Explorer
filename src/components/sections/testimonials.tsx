import { Card, CardContent } from "@/components/ui/card";
import ThreeScene from "../common/3d-placeholder";


const testimonials = [
  {
    name: "John Doe",
    title: "CEO, Energy Corp",
    quote: "Meindo's professionalism and commitment to quality were evident throughout our project. They are a true partner in every sense of the word.",
    modelType: "sphere" as const
  },
  {
    name: "Jane Smith",
    title: "Project Director, Petro Solutions",
    quote: "Their engineering expertise and innovative solutions were critical to the success of our complex petrochemical plant expansion. Highly recommended.",
    modelType: "cube" as const
  },
  {
    name: "Ahmad Riyadi",
    title: "Operations Manager, Gas Nusantara",
    quote: "The efficiency and safety standards of Meindo's installation team are second to none. They delivered on time and on budget.",
    modelType: "knot" as const
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Building lasting partnerships through exceptional service and results.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
               <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <ThreeScene modelType={testimonial.modelType}/>
              </div>
              <CardContent className="flex flex-col items-center text-center gap-4">
                <blockquote className="text-lg italic">"{testimonial.quote}"</blockquote>
                <div className="font-semibold">
                  {testimonial.name}
                  <p className="text-sm text-muted-foreground font-normal">{testimonial.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
