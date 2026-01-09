import { Featured } from '../components/projects/Featured';
import { ListProjects } from '../components/projects/ListProjects';
import { Testimonials } from '../components/projects/Testimonials';

export default function ProjectsView() {
  return (
    <div className="bg-white">
      <section className="bg-[#191921] py-24 relative">
        <div className="container mx-auto px-6 lg:px-28">
          <h1 className="font-commissioner text-title-hero text-white">Our Projects</h1>

          <p className="font-commissioner text-description-hero text-white mt-8 max-w-2xl">
            We create impactful brand experiences through strategy, design and technology.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 h-2 w-32 bg-[#F94F4F]" />
      </section>

      <ListProjects />

      <Featured />

      <Testimonials />
    </div>
  );
}
