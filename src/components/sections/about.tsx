import ThreeScene from '../common/3d-placeholder';

export default function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              About Meindo Elang Indah
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Meindo Elang Indah is one of the leading EPCI companies in Indonesia, providing fully integrated solutions in Engineering, Procurement, Construction, and Installation services for the Petrochemical, Energy, and upstream Oil & Gas Industry.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Founded in 1987, Meindo commenced its Engineering and Construction business in 1991 as a petrochemical contractor before venturing into the upstream Oil and Gas sector. We clinched our first O&G project (Peciko I) in 1997 for Total E & P Indonesie. Since then, we have successfully managed more than 150 onshore and offshore O&G projects in Indonesia. With over 20 years of experience, Meindo has built our local presence as the leader in topside, jacket and module fabrication, onshore/offshore pipeline installation in Indonesia.
            </p>
          </div>
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
            <ThreeScene modelType="dodecahedron" />
          </div>
        </div>
      </div>
    </section>
  );
}
