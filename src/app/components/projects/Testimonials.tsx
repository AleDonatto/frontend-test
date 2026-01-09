export const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, Bright Studio',
      comment:
        'Working with this team was a game changer. They truly understood our brand and translated it into a powerful digital experience.',
    },
    {
      id: 2,
      name: 'Michael Lee',
      role: 'Founder, TechNova',
      comment:
        'Their strategic approach and attention to detail exceeded our expectations. The results speak for themselves.',
    },
    {
      id: 3,
      name: 'Emma Wilson',
      role: 'Marketing Director, Flow',
      comment:
        'An incredible team that delivers not just beautiful design, but real business value.',
    },
  ];

  return (
    <div>
      <div className="bg-[#191921] py-32 relative">
        <div className="container mx-auto px-6 lg:px-28">
          {/* Header */}
          <div className="max-w-xl mb-20">
            <h2 className="font-commissioner text-title-cardDesing text-white">
              What our clients say
            </h2>

            <p className="font-commissioner text-description-cardDesing text-white mt-6">
              We’ve helped brands grow, connect and stand out through thoughtful design and
              strategic thinking.
            </p>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonials.map((item) => (
              <div key={item.id} className="bg-white p-10 relative group">
                {/* detalle rojo */}
                <div className="absolute top-0 left-0 w-2 h-full bg-[#F94F4F]" />

                <p className="font-commissioner text-normal text-black leading-relaxed">
                  “{item.comment}”
                </p>

                <div className="mt-8">
                  <p className="font-commissioner text-title text-black">{item.name}</p>
                  <p className="font-commissioner text-normal text-gray-600">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* detalle visual */}
        <div className="absolute bottom-0 right-0 h-2 w-40 bg-[#F94F4F]" />
      </div>
    </div>
  );
};
