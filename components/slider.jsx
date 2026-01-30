"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay"; // optional but recommended

// const Slider = () => {
//   return (
//     <Swiper
//       modules={[Navigation, Pagination, Autoplay]} 
//       spaceBetween={20} 
//       slidesPerView={1} 
//       navigation 
//       pagination={{ clickable: true }}
//       autoplay={{ delay: 3000, disableOnInteraction: false }}
//       loop={true}
//     >
//   {Array.from({length:8}).map((_,i)=>(
//     <SwiperSlide key={i}>
//         <img src={`/assets/images/swiper/img${i+1}.png`} alt="{`Slide{i+1}`}" />
//     </SwiperSlide>
//   ))
//   }
//     </Swiper>
//   );
// };

const Slider = () => {
    return (
        <div className="w-full max-w-[1600px] mx-auto ">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={3} // Shows 3 slides at a time
                navigation
                pagination={{ clickable: true }}
                loop={true}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                breakpoints={{
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}>
                {
                    Array.from({ length: 8 }).map((_, i) => (
                        <SwiperSlide key={i} className="flex justify-center">
                            <div className="relative w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-lg transition-transform duration-500 hover:scale-105">
                                <Image
                                    src={`/assets/images/swiper/img${i + 1}.png`}
                                    alt={`Slide ${i + 1}`}
                                    fill
                                    style={{ objectFit: "cover", transition: "transform 0.5s" }}
                                    className="rounded-lg w-[500px] h-[500px] group-hover:scale-110 "
                                />
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            {/* Custom styles */}
            <style jsx global>{`
        /* Navigation arrows color */
        .swiper-button-next,
        .swiper-button-prev {
          color: #f28b6c; /* Change to your desired color */
          top: 50%;
          transform: translateY(-50%);
        }
        /* Pagination dots color */
        .swiper-pagination-bullet {
          background: #ddd; /* inactive dots */
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #f28b6c; /* active dot color */
        }
        /* Hover effect on pagination bullets */
        .swiper-pagination-bullet:hover {
          background: #ffa07a; /* hover color */
        }
      `}</style>

        </div>
    )
}

export default Slider
