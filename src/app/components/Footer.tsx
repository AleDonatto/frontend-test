'use client';
import Image from 'next/image';
import { ButtonApp } from './ButtonApp';

export const Footer = () => {
  return (
    <div>
      <div className="h-[300px] w-full bg-[var(--white)] flex content-center">
        <Image
          className="pr-10 midfooter"
          src="/images/mid.svg"
          alt="Logo"
          width={100}
          height={100}
        />
        <div className="grid sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 ">
          <div className="xl:col-span-3 content-center pl-10">
            <p className="text-[var(--black)] font-commissioner text-title-cardDesing">
              Let's bulld something
            </p>
            <p className="text-[var(--black)] font-commissioner text-title-cardDesing">
              great together
            </p>
          </div>
          <div className="xl:col-span-1 content-center px-28">
            <ButtonApp text="Shedule a Call" color="red" />
          </div>
        </div>
      </div>
    </div>
  );
};
