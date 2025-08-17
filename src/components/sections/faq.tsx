import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ThreeScene from "../common/3d-placeholder";

const faqs = [
  {
    question: "What is EPCI and how does Meindo differ?",
    answer: "EPCI stands for Engineering, Procurement, Construction, and Installation. Meindo distinguishes itself by providing a fully integrated, in-house solution. This means we manage every phase, ensuring seamless communication, optimized schedules, and consistent quality control, which ultimately de-risks the project for our clients."
  },
  {
    question: "What are your core areas of expertise?",
    answer: "We specialize in large-scale projects for the upstream Oil & Gas (offshore and onshore), Petrochemical, and Renewable Energy sectors. Our core strengths include topside and jacket fabrication, subsea pipeline installation, and complex module construction."
  },
  {
    question: "How do you uphold international quality and safety standards?",
    answer: "Safety and quality are non-negotiable. We are certified for ISO 9001, ISO 14001, and ISO 45001. Our project execution model incorporates rigorous safety management systems, continuous personnel training, and regular third-party audits to ensure we meet and exceed international benchmarks."
  },
  {
    question: "Can Meindo support renewable energy projects?",
    answer: "Yes. We are actively leveraging our extensive experience in offshore structures and installation to support the renewable energy transition. This includes fabrication for offshore wind foundations and substations, as well as infrastructure for other green energy initiatives."
  },
  {
    question: "How does Meindo integrate technology and innovation in its projects?",
    answer: "We are committed to innovation. Meindo integrates cutting-edge technology like 3D modeling, digital twins for asset management, automated welding, and advanced project management software. This allows us to improve design accuracy, streamline construction, enhance safety, and provide clients with real-time progress tracking."
  },
  {
    question: "What is your approach to project management?",
    answer: "Our project management approach is client-centric and collaborative. We assign a dedicated project management team to each project, ensuring a single point of contact. We utilize a phased-gate process, with clear milestones and deliverables, to ensure projects stay on schedule and within budget, while maintaining transparent communication with all stakeholders."
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
           <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline mb-4">
              Your Questions Answered
            </h2>
            <p className="text-muted-foreground mb-8">
                Find clear answers to common inquiries about our integrated services, standards, and capabilities.
            </p>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
           </div>
           <div className="mt-8 md:mt-0">
                <ThreeScene modelType="torus"/>
           </div>
        </div>
      </div>
    </section>
  );
}
