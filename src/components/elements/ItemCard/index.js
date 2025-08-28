"use client";

import { useState } from "react";
import Image from "next/image";
import "./styles.scoped.scss";

export default function ItemCard({ data }) {
  const [selected, setSelected] = useState(0);
  const itemIcon = data?.item_icon;
  return (
    <div className="container-card">
      {data?.itemPrice.map((item, index) => (
        <div
          className={`item-card ${selected === index ? "item-selected" : ""}`}
          key={index}
          onClick={() => setSelected(index)}
        >
          <div>
            <h1 className="title">{item.name}</h1>
            <p>{item.price}</p>
          </div>
          <div>
            <Image
              src={itemIcon}
              width={50}
              height={50}
              className="item-icon"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
