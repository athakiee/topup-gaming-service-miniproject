"use client";
import { Tabs } from "antd";
import Card from "../ProductCard";

export default function TitleTabs({ children }) {
  const popular = children.filter((item) => {
    return item.categories === "popular";
  });
  const voucher = children.filter((item) => {
    return item.type === "voucher";
  });
  const livestream = children.filter((item) => {
    return item.type === "livestream";
  });
  const others = children.filter((item) => {
    return item.categories === "others";
  });
  const items = [
    {
      key: "1",
      label: `Best Seller`,
      children: <Card data={popular} />,
    },
    {
      key: "2",
      label: `Game Lain`,
      children: <Card data={others} />,
    },
    {
      key: "3",
      label: `Live Stream`,
      children: <Card data={livestream} />,
    },
    {
      key: "4",
      label: `Voucher Game`,
      children: <Card data={voucher} />,
    },
  ];

  return <Tabs defaultActiveKey="1" items={items} />;
}
