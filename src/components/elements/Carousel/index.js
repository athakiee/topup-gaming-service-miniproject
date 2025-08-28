"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper";
import Image from "next/image";
import "./styles.scoped.scss";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Carousel({ slider }) {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={30}
      loop={true}
      centeredSlides
      pagination={{
        clickable: true,
      }}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper"
    >
      {slider.map((item, index) => (
        <SwiperSlide key={index}>
          <a href={item?.link} target="_blank">
            <Image
              src={item?.item}
              alt={item?.name}
              width={1200}
              height={400}
            />
          </a>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
