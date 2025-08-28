import "./styles.scoped.scss";
import item from "@/constants/items";
import { Collapse, Input, InputNumber, Select } from "antd";
import Image from "next/image";
import ItemCard from "@/components/elements/ItemCard";
import payment from "@/constants/payment";

export default function Product({ slug }) {
  const product = item.filter((item) => {
    return item.slug === slug;
  });
  const itemList = product[0]?.data;
  return (
    <div className="container">
      <div className="banner">
        <a href="/" className="back-button">
          <Image src={"/assets/back.png"} width={30} height={30} />
          <p>Back</p>
        </a>
        <Image
          src="/assets/banner_product.png"
          width={1200}
          height={400}
          className="image"
          alt={product[0]?.name}
        />
      </div>
      <div className="content">
        <div className="infoWrapper">
          <div className="info">
            <Image
              src={product[0]?.cover}
              width={300}
              height={300}
              alt={product[0]?.name}
              className="product_cover"
            />
            <h1 className="title">{product[0]?.name}</h1>
            <br />
            <p>{product[0]?.data?.detailInfo}</p>
          </div>
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/star.png"} width={40} height={40} />
              <h1 className="title">Testimony</h1>
            </div>
          </div>
        </div>
        <div className="formWrapper">
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/number-one.png"} width={40} height={40} />
              <h1 className="title">Enter Your Account Data</h1>
            </div>
            {product[0]?.data?.serverInfo ? (
              <div className="dual_input">
                <Input placeholder="Input UID" />
                <Select
                  options={product[0]?.data?.serverList}
                  showSearch
                  placeholder="Pilih Server"
                  optionFilterProp="children"
                  filterOption={(input, option) =>
                    (option?.label ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                />
              </div>
            ) : (
              <Input placeholder="Input UID" />
            )}
          </div>
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/number-2.png"} width={40} height={40} />
              <h1 className="title">Select the Nominal You Want to Buy</h1>
            </div>
            <div>
              <ItemCard data={itemList} />
            </div>
          </div>
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/number-3.png"} width={40} height={40} />
              <h1 className="title">Enter the Total Quantity</h1>
            </div>
            <InputNumber placeholder="Input Quantity" min={1} max={5} />
          </div>
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/number-four.png"} width={40} height={40} />
              <h1 className="title">No. WhatsApp</h1>
            </div>
            <Input placeholder="Input your WhatsApp Number" />
          </div>
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/number-5.png"} width={40} height={40} />
              <h1 className="title">Select the Payment You Want to Use</h1>
            </div>
            <Collapse items={payment} defaultActiveKey={["1"]} />
          </div>
          <div className="account">
            <div className="sub_section">
              <Image src={"/assets/six.png"} width={40} height={40} />
              <h1 className="title">Promo Code</h1>
            </div>
            <Input placeholder="Input your Promo Code" />
          </div>
          <button className="order-btn">Order Sekarang</button>
        </div>
      </div>
    </div>
  );
}
