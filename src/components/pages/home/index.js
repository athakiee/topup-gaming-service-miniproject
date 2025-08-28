import Carousel from "@/components/elements/Carousel";
import TitleTabs from "@/components/elements/Tab";
import Card from "@/components/elements/ProductCard";
import "./styles.scoped.scss";
import slider from "@/constants/slider";
import item from "@/constants/items";

export default function Home() {
  return (
    <div className="container">
      <div className="carousel">
        <Carousel slider={slider} />
      </div>
      <div className="contents">
        <div className="main">
          <h1 className="title">All Product</h1>
          <div className="line" />
          <Card data={item} />
        </div>
        <div className="tabs">
          <TitleTabs children={item} />
        </div>
      </div>
    </div>
  );
}
