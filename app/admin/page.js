"use client";
import { useState } from "react";
import { NavbarEdit } from "../../components/admin/navbarEdit/NavbarEdit";
import DemoNavbar from "../../components/admin/rundemo/navbar/DemoNavbar";
import DemoSession from "../../components/admin/rundemo/session/DemoSession";

import SessionAdd from "../../components/admin/sessionEdit/SessionAdd";
export default function AdminPage() {
  const [navbarRef, setNavbarRef] = useState(0);
  const [sessionRef, setSessionRef] = useState(0);
  return (
    <>
      <div className="grid grid-cols-2">
        <div className="border-r-2 border-gray-950">
          <div className="w-full flex flex-col items-center justify-center gap-5 mt-2">
            <NavbarEdit setNavbarRef={setNavbarRef} />
            <div className="grid grid-cols-4 grid-rows-4 border-2 border-amber-300 p-2">
              <SessionAdd setSessionRef={setSessionRef} />
            </div>
          </div>
        </div>
        <div>
          <div>
            <DemoNavbar navbarRef={navbarRef} />
            <DemoSession sessionRef={sessionRef} />
          </div>
        </div>
      </div>
    </>
  );
}
