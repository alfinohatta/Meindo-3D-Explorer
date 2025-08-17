import { Button } from "@/components/ui/button";
import Link from "next/link";
import ThreeScene from "../common/3d-placeholder";

export default function HomeSection() {
  return (
    <section id="home" className="relative w-full h-[100dvh] min-h-[600px] flex items-center justify-center text-center overflow-hidden">
       <div className="absolute inset-0 z-0">
        <ThreeScene />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm"></div>
      </div>
      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter font-headline animate-fade-in-down">
            Pioneering the Future of Energy Infrastructure
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            Meindo Elang Indah delivers world-class EPCI solutions, shaping the landscape of the oil & gas, petrochemical, and energy sectors with innovation and excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg">
              <Link href="#services">Explore Our Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
