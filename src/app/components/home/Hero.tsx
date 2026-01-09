import Image from 'next/image';
import { ButtonApp } from '../ButtonApp';

export const Hero = () => {
  return (
    <div
      className="
      bg-white
      lg:h-[850px]
      lg:bg-[url('/images/home/bghero.png')]
      lg:bg-cover
      lg:bg-center
      lg:bg-no-repeat
    "
    >
      <Image
        src="/images/home/heromobile.png"
        alt="Hero mobile"
        width={400}
        height={500}
        className="w-full block lg:hidden"
      />

      <div className="xl:container p-4 pb-10 xl:pb-0 xl:px-28 lg:py-10 lg:mx-5">
        <p className="font-commissioner text-title-hero text-black mt-16">Branding &</p>
        <p className="font-commissioner text-title-hero text-black">website desing</p>
        <p className="font-commissioner text-title-hero text-black">agency</p>

        <p className="font-commissioner text-description-hero text-black my-10 lg:w-[60%]">
          We specialize in visual storytelling by creating cohesive brand and website design
          solutions for small businesses, giving lasting impressions to audiences in a digital
          world.
        </p>

        <ButtonApp text="Learn More" color="red" />
      </div>
    </div>
  );
};
