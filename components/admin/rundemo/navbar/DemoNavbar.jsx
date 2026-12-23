"use clinet";
import { useEffect, useState } from "react";
import Navbar from "../../../Navbar";
export default function DemoNavbar({ navbarRef }) {
  const [tabNav, setTabNav] = useState([]);

  useEffect(() => {
    async function getTabNav() {
      try {
        const res = await fetch("/api/navbar");
        const data = await res.json();
        setTabNav(data.navbar);
        console.log(data.navbar);
      } catch (error) {
        console.error("Error fetching navbar:", error);
      }
    }
    getTabNav();
  }, [navbarRef]);

  return (
    <>
      <Navbar
        company_logo={
          "https://storage.socioledger.com/aanyor/gold/attachment/20261219/87895a15-d04e-4f6a-92f3-eb7d5bda50ee-3497.jpeg"
        }
        company_name={"Raj Laxmi"}
        instagram_url={"https://socioledger.com/"}
        nav_tabs={tabNav}
      />
    </>
  );
}
