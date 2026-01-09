import Image from 'next/image';
import { ButtonApp } from '../ButtonApp';
import { CardBrands } from './CardBrands';

export const CardDesing = () => {
  const strategy = [
    {
      id: '01',
      title: 'Brand Strategy',
      description:
        'Brand strategy is critical for long-term success. Outshining competitors and capturing the target audience are key.',
    },
    {
      id: '02',
      title: 'Brand Desing',
      description:
        'Keeping the brand design unique and meaningful helps in communicating the brand’s timeless value effectively.',
    },
    {
      id: '03',
      title: 'Web Desing',
      description:
        'A beautifully crafted website is the best tool for brand awareness, and ultimately results in increased revenues. ',
    },
  ];

  return (
    <div>
      <div className="relative grid grid-cols-1 md:grid-cols-2 z-20">
        <Image
          src="/images/midred.svg"
          alt="desing is strategic"
          width={100}
          height={100}
          className="absolute top-50 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
        />

        <div className="">
          <Image
            src="/images/home/bannerHome.jpg"
            alt="desing is strategic"
            width={500}
            height={500}
            className="w-full h-[300px] lg:h-full object-cover"
          />
        </div>
        <div className="bg-[#191921] pb-10 lg:pb-0">
          <div className="mt-16 w-full flex items-center justify-center mt-[50px] lg:mt-[120px]">
            <div className="w-full p-4 lg:w-[70%] ">
              <div className="flex flex-row lg:flex-col">
                <h1 className="text-white font-commissioner text-title-cardDesing">
                  <span className="text-[var(--red)] ">Desing</span> is
                </h1>
                <h1 className="text-white font-commissioner text-title-cardDesing ml-2 lg:ml-0 lg:mt-1">
                  strategic.
                </h1>
              </div>

              <p className="my-10 text-description-cardDesing font-commissioner">
                “A well-crafted design strategy consistently produces desired outcomes and brand
                awareness. We are firm believers that success lies in creative collaboration with
                our clients.”
              </p>

              <ButtonApp text="Schedule a Call" color="red" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-5 h-[990px] lg:h-[1280px] lg:-mt-[180px] ">
        <p className="bg-[var(--red)] lg:bg-transparent text-white lg:absolute lg:left-28 lg:top-1/3 text-title-cardDesing font-commissioner font-bold px-5 pt-16 lg:pt-0 lg:mt-16 lg:text-black z-40 lg:w-[40%] ">
          Our approach for creating a winning brand
        </p>
        <div className="col-span-2 bg-white relative z-10 h-full">
          {/* <div className="pl-28 flex items-center content-center h-full"></div> */}
        </div>
        <div className="col-span-3 bg-[#F94F4F] relative z-30 h-full">
          <div className="w-full flex items-center justify-center lg:mt-[120px]">
            <div className="w-[90%] lg:w-[50%]">
              {strategy.map((item) => (
                <CardBrands key={item.id} {...item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
