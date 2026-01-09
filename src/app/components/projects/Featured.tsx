import { ButtonApp } from '../ButtonApp';

export const Featured = () => {
  return (
    <div>
      <div className="my-10">
        <section className="relative -mt-32 z-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 h-[600px]">
            {/* Texto */}
            <div className="lg:col-span-2 bg-white relative flex items-center">
              <div className="absolute bg-[#191921] p-12 lg:p-16 w-[90%] lg:w-[520px] xl:w-[720px]">
                <h2 className="text-white font-commissioner text-title-cardDesing">
                  Featured Project
                </h2>

                <p className="text-description-cardDesing text-white mt-6 mb-5">
                  Branding & website redesign for a tech startup focused on fintech solutions.
                </p>

                <ButtonApp text="View Project" color="red" />
              </div>
            </div>

            {/* Imagen */}
            <div
              className="lg:col-span-3"
              style={{
                backgroundImage: "url('/images/projects/featured.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          </div>
        </section>
      </div>
    </div>
  );
};
