'use client';
import Image from 'next/image';
import { ButtonApp } from './ButtonApp';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const Navbar = () => {
  const [open, setOpen] = useState<boolean>(false);
  const router = useRouter();

  const handleNavigation = (route: string) => {
    router.push(route);
    setOpen(false);
  };

  return (
    <header className="relative">
      <div className="flex h-[90px] w-full">
        {/* LOGO */}
        <div className="bg-[var(--white)] h-full flex items-center flex-1 px-5 lg:px-28">
          <Image src="/images/logo.png" alt="Logo" width={190} height={100} />
        </div>

        {/* DESKTOP MENU */}
        <div className="bg-[var(--red)] h-full flex-1 hidden lg:flex items-center px-28">
          <ul className="flex gap-10 items-center">
            <li className="text-link-navbar cursor-pointer text-white">About</li>
            <li className="text-link-navbar cursor-pointer text-white">Service</li>
            <li
              className="text-link-navbar cursor-pointer text-white"
              onClick={() => handleNavigation('/projects')}
            >
              Projects
            </li>
            <li>
              <ButtonApp text="Contact" color="black" />
            </li>
          </ul>
        </div>

        {/* MOBILE HAMBURGER */}
        <div className="bg-[var(--white)] h-full flex items-center justify-end px-6 lg:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
            className="text-[var(--black)]"
          >
            {open ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute top-[90px] left-0 w-full bg-[var(--blackbg)] z-50 lg:hidden">
          <ul className="flex flex-col gap-6 px-6 py-8">
            <li className="text-link-navbar text-white">About</li>
            <li className="text-link-navbar text-white">Service</li>
            <li
              className="text-link-navbar text-white"
              onClick={() => {
                handleNavigation('/projects');
                setOpen(false);
              }}
            >
              Projects
            </li>
            <li>
              <ButtonApp text="Contact" color="red" />
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
