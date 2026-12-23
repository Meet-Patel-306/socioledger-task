"use client";
import Navbar from "../Navbar";
import Product from "../products/product";
export default function Home() {
  return (
    <>
      <Navbar
        company_logo={
          "https://storage.socioledger.com/aanyor/gold/attachment/20261219/87895a15-d04e-4f6a-92f3-eb7d5bda50ee-3497.jpeg"
        }
        company_name={"Raj Laxmi"}
        instagram_url={"https://socioledger.com/"}
        nav_tabs={[
          { name: "home", url: "home" },
          { name: "about", url: "about" },
        ]}
      />
      <Product />
    </>
  );
}
