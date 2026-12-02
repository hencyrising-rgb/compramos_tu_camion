
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import Section from "./Section";
import SectionTitle from "./SectionTitle";
import { brands } from "../../data/common";

export default function Manufacturers({ text }: { text?: string }) {
  // Repeat the brands so there are enough slides to loop and scroll
  const slides = [...brands, ...brands];

  return (
    <>
      <SectionTitle
        center
        tag="Manufacturers"
        title="We Buy Trucks From Leading Manufacturers"
        text={text}
      />

      <Swiper
        modules={[Autoplay, Pagination]}
        loop
        speed={700}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        slidesPerView={2}
        spaceBetween={16}
        breakpoints={{
          640: { slidesPerView: 4, spaceBetween: 16 },
          1024: { slidesPerView: 7, spaceBetween: 16 },
        }}
        pagination={{
          el: ".manufacturers-pagination",
          clickable: true,
        }}
      >
        {slides.map(({ name, logo }, index) => (
          <SwiperSlide key={`${name}-${index}`}>
            <div className="flex h-[142px] items-center justify-center rounded-xl border border-border bg-white p-4">
              <img
                src={logo}
                alt={name}
                className="max-h-[80px] object-contain grayscale"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination Dots */}
      <div
        className="manufacturers-pagination mt-[20px] flex items-center justify-center gap-[8px]
        [&_.swiper-pagination-bullet]:!m-0
        [&_.swiper-pagination-bullet]:!size-[7px]
        [&_.swiper-pagination-bullet]:!rounded-full
        [&_.swiper-pagination-bullet]:!bg-[#E5E5E5]
        [&_.swiper-pagination-bullet]:!opacity-100
        [&_.swiper-pagination-bullet]:transition-all
        [&_.swiper-pagination-bullet-active]:!h-[7px]
        [&_.swiper-pagination-bullet-active]:!w-[16px]
        [&_.swiper-pagination-bullet-active]:!bg-[#FF7917]"
      />
    </>
  );
}
