"use client";

import * as React from "react";

import { useMediaQuery } from "../../../hooks/use-media-query";
import { Button } from "../../ui/button";
import NavbarAdd from "./NavbarAdd";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../ui/drawer";

export function NavbarEdit({ setNavbarRef }) {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (isDesktop) {
    return (
      <>
        <div className="flax justify-center font-extrabold">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              render={<Button variant="outline">Add Tabs in Navbar</Button>}
            />
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Tabs</DialogTitle>
                <DialogDescription>Add new Tabs in navbar</DialogDescription>
                <NavbarAdd setNavbarRef={setNavbarRef} />
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex justify-center font-extrabold">
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger
            render={<Button variant="outline">Add Tabs in Navbar</Button>}
          />
          <DrawerContent>
            <DrawerHeader className="text-left">
              <DrawerTitle>Add New Tabs</DrawerTitle>
              <DrawerDescription>Add new Tabs in navbar</DrawerDescription>
            </DrawerHeader>
            <NavbarAdd setNavbarRef={setNavbarRef} />
          </DrawerContent>
        </Drawer>
      </div>
    </>
  );
}
