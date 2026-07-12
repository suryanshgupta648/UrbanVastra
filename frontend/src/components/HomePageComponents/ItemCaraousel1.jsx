import React from "react";
import ItemCaraouselCard from "./ItemCaraouselCard1";
import "./css/ItemCaraousel1.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Pagination, Autoplay, Navigation } from "swiper/modules";

import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

export default function App({ data, sectionName }) {
  const items = data.slice(0, 10);
  const sectionId = sectionName ? sectionName.replace(/[^a-zA-Z0-9]/g, '-') : 'default';

  return (
    <div className="w-full py-5 bg-mist-50">
      <h1 className="text-2xl mx-5 mb-4 font-bold">
        {sectionName}
      </h1>
  
      <div className="relative px-10 lg:px-14">
        <Swiper
          className="mensKurtaSwiper w-full"
          loop={true}
          navigation={{
            nextEl: `.swiper-next-${sectionId}`,
            prevEl: `.swiper-prev-${sectionId}`
          }}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1.5, spaceBetween: 12 },
            480: { slidesPerView: 2.2, spaceBetween: 16 },
            640: { slidesPerView: 2.5, spaceBetween: 16 },
            768: { slidesPerView: 3.2, spaceBetween: 20 },
            1024: { slidesPerView: 4.2, spaceBetween: 24 },
            1280: { slidesPerView: 4.5, spaceBetween: 24 },
            1536: { slidesPerView: 5, spaceBetween: 24 }
          }}
          pagination={false}
          modules={[Pagination, Autoplay, Navigation]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
        >
          {items.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!h-auto flex justify-center py-4"
            >
              <ItemCaraouselCard item={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        <button className={`swiper-prev-${sectionId} absolute top-1/2 left-2 -translate-y-1/2 z-50 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-black hover:text-white transition-colors cursor-pointer`}>
          <KeyboardArrowLeftIcon />
        </button>
        <button className={`swiper-next-${sectionId} absolute top-1/2 right-2 -translate-y-1/2 z-50 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 hover:bg-black hover:text-white transition-colors cursor-pointer`}>
          <KeyboardArrowRightIcon />
        </button>
      </div>  
    </div>
  );
}