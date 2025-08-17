import ThreeScene from "../common/3d-placeholder";

const partners = [
  { name: "TotalEnergies", description: "Long-standing collaboration on major offshore O&G projects in Indonesia.", modelType: "sphere" as const },
  { name: "Chevron", description: "Partnering on deepwater exploration and production infrastructure.", modelType: "cube" as const },
  { name: "Saipem", description: "Strategic alliance for complex subsea installation and heavy lift operations.", modelType: "knot" as const },
  { name: "Pertamina", description: "Key partner in developing Indonesia's national energy infrastructure and resilience.", modelType: "torus" as const },
  { name: "Siemens Energy", description: "Integrating cutting-edge technology for power generation and control systems.", modelType: "cylinder" as const },
  { name: "TechnipFMC", description: "Joint ventures in engineering and technology for petrochemical facilities.", modelType: "octahedron" as const },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Our Valued Partners
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            We build strong, collaborative relationships with global industry leaders to deliver superior results and drive technological advancement.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center transition-all duration-300">
                <div className="relative w-full h-48 rounded-lg overflow-hidden shadow-lg group">
                    <ThreeScene modelType={partner.modelType} />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-4">
                        <h3 className="text-white text-xl font-bold">{partner.name}</h3>
                        <p className="text-white/80 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{partner.description}</p>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
