"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Carousel({ data }: { data: any[] }) {
  const router = useRouter();
  const settings = {
    slidesToScroll: 1,
    infinite: false,
    slidesToShow: 3,
  };
  return (
    <div className="slider-container w-full">
      <Slider settings={settings}>
        {data.map((item) => (
          <div
            key={item.id}
            className="relative w-[350]! h-[350] rounded-[40px] overflow-hidden p-10"
            onClick={() => {
              router.push(`/post/${item.id}`);
            }}
          >
            <span className="bg-black rounded-full px-6 py-2 text-white">
              {item.category}
            </span>
            <h2 className="text-white font-semibold mt-4 text-xl">
              {item.short_description}
            </h2>
            <Image
              src={item.image}
              alt={item.category}
              className="absolute aspect-video inset-0 -z-1 _opacity-80"
              width={350}
              height={350}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
