import React from 'react';

export const ListProjects = () => {
  const listProjects = [
    {
      title: 'Project 1',
      description: 'Branding / Web Design',
      image: '/images/projects/example-project.jpg',
    },
    {
      title: 'Project 2',
      description: 'Branding / Web Design',
      image: '/images/projects/example-project.jpg',
    },
    {
      title: 'Project 3',
      description: 'Branding / Web Design',
      image: '/images/projects/example-project.jpg',
    },
    {
      title: 'Project 4',
      description: 'Branding / Web Design',
      image: '/images/projects/example-project.jpg',
    },
    {
      title: 'Project 5',
      description: 'Branding / Web Design',
      image: '/images/projects/example-project.jpg',
    },
    {
      title: 'Project 6',
      description: 'Branding / Web Design',
      image: '/images/projects/example-project.jpg',
    },
  ];

  return (
    <div>
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-28">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {listProjects.map((item) => (
              <div key={item.title} className="group cursor-pointer">
                {/* Imagen */}
                <div
                  className="h-[320px] relative overflow-hidden"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-[#191921]/80 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <span className="text-white font-commissioner text-title">View Project</span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="mt-6 font-commissioner text-title">{item.title}</h3>
                <p className="font-commissioner text-normal text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
