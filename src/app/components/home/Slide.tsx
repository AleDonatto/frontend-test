import { IconButton } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export interface SlideProps {
  title: string;
  secondaryTitle: string;
  subtitle: string;
  description: string;
  backgroundImage: string;
  onClickLeft?: () => void;
  onClickRight?: () => void;
}

export const Slide = ({
  title,
  secondaryTitle,
  subtitle,
  description,
  backgroundImage,
  onClickLeft,
  onClickRight,
}: SlideProps) => {
  return (
    <div className="w-full h-[520px] lg:h-[710px] relative">
      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="lg:col-span-2 bg-white lg:relative lg:z-30 order-2 lg:order-1">
          <div className="absolute bg-[#191921] h-[320px] w-[420px] lg:h-[490px] lg:w-[510px] xl:h-[490px] xl:w-[880px] flex items-center justify-center p-16">
            <div className="flex flex-col">
              <Image
                src="/images/midwhite.svg"
                alt="desing is strategic"
                width={100}
                height={100}
                className="absolute top-50 left-2/2 -translate-x-1/2 -translate-y-1/2 z-40 midslide"
              />
              <h1 className="text-white text-left font-commissioner text-title-cardDesing">
                {title}
              </h1>
              <h1 className="text-white text-left font-commissioner text-title-cardDesing">
                {secondaryTitle}
              </h1>

              <div className="flex mt-10 gap-4">
                <IconButton
                  sx={{
                    color: '#F94F4F',
                    borderColor: '#F94F4F',
                    border: '1px solid #F94F4F',
                  }}
                  onClick={() => onClickLeft?.()}
                >
                  <ChevronLeft />
                </IconButton>
                <IconButton
                  sx={{
                    color: '#F94F4F',
                    borderColor: '#F94F4F',
                    border: '1px solid #F94F4F',
                  }}
                  onClick={() => onClickRight?.()}
                >
                  <ChevronRight />
                </IconButton>
              </div>
            </div>
          </div>
        </div>

        <div
          className="col-span-3 h-[520px] lg:h-[710px] order-1 lg:order-2 lg:relative"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute bottom-0 right-0 p-16">
            <h1 className="text-white font-commissioner text-title">{subtitle}</h1>
            <p className="text-white font-commissioner text-normal text-right">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
