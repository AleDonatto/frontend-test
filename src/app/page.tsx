'use client';
import { useEffect, useState } from 'react';
import { CardDesing } from './components/home/CardDesing';
import { Hero } from './components/home/Hero';
import { Slide, SlideProps } from './components/home/Slide';

export default function Home() {
  const slides: SlideProps[] = [
    {
      title: 'Brand naming & ',
      secondaryTitle: 'guidelines',
      subtitle: 'Lean Product Readmap',
      description: '2019 Project',
      backgroundImage: '/images/home/bannerHome.jpg',
    },
    {
      title: 'Brand naming & ',
      secondaryTitle: 'merchandise',
      subtitle: 'New Majestic Hotel',
      description: '2018 Project',
      backgroundImage: '/images/home/bannerHome1.jpg',
    },
    {
      title: 'Brand naming & ',
      secondaryTitle: 'web desings',
      subtitle: 'Crypto Dashboard',
      description: '2016 Project',
      backgroundImage: '/images/home/bannerHome2.jpg',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [selectedSlide, setSelectedSlide] = useState<SlideProps | null>(null);

  const handleLeftClick = () => {
    setCurrentSlide((prevSlide) => Math.max(0, prevSlide - 1));
  };

  const handleRightClick = () => {
    setCurrentSlide((prevSlide) => Math.min(slides.length - 1, prevSlide + 1));
  };

  useEffect(() => {
    setSelectedSlide(slides[currentSlide]);
  }, [currentSlide]);

  return (
    <div className="">
      <Hero />

      <CardDesing />

      <div className="pb-[320px] lg:pb-0">
        {selectedSlide && (
          <Slide
            key={selectedSlide.title + selectedSlide.subtitle}
            {...selectedSlide}
            onClickLeft={handleLeftClick}
            onClickRight={handleRightClick}
          />
        )}
      </div>
    </div>
  );
}
