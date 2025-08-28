"use client";

import Image from "next/image";
import "./styles.scoped.scss";

export default function ProductCard({ data }) {
  return (
    <div className="container-card">
      {data.map((item, index) => (
        <a
          className="group relative max-h-[300px] transform overflow-hidden rounded-2xl duration-300 ease-in-out hover:shadow-2xl hover:ring-2 hover:ring-primary-500 hover:ring-offset-2 hover:ring-offset-blue-800"
          key={index}
          href={"/product/" + item?.slug}
        >
          <Image
            src={item?.cover}
            alt={item?.name}
            width={200}
            height={300}
            className="image"
          />
          <article className="absolute py-1 inset-x-0 -bottom-12 z-10 flex transform flex-col px-3 transition-all duration-300 ease-in-out group-hover:bottom-3 bg-black sm:px-4 group-hover:sm:bottom-4">
            <h2 className="truncate text-sm font-semibold text-blue-200 sm:text-base">
              {item?.name}
            </h2>
            <p className="truncate text-xxs text-blue-400 sm:text-xs">
              {item?.publisher}
            </p>
          </article>
        </a>
      ))}
    </div>
  );
}
