"use client";

import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogClose,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";

import { Button } from "../../ui/button";
import { Field, FieldGroup } from "../../ui/field";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";

export default function SessionForm({ setSessionRef }) {
  const [element, setElement] = useState([]);
  const [elementType, setElementType] = useState("istext");

  // Submit session
  async function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const order = Number(formData.get("order"));

    const payload = {
      name,
      order,
      element,
    };

    console.log(payload, "Session Data");

    try {
      const res = await fetch("/api/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create session");
      }

      setSessionRef((prev) => prev + 1);
      setElement([]);
    } catch (err) {
      console.error(err);
    }
  }

  // Add element
  function handleElementAdd(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const newElement = {
      rowstart: Number(formData.get("rowstart")),
      rowend: Number(formData.get("rowend")),
      colstart: Number(formData.get("colstart")),
      colend: Number(formData.get("colend")),

      istext: elementType === "istext",
      isimage: elementType === "isimage",

      text: formData.get("text"),
      textblold: Number(formData.get("textblold")),
      textcolor: formData.get("textcolor"),
      bgcolor: formData.get("bgcolor"),
      textsize: Number(formData.get("textsize")),
      imageurl: formData.get("imageurl"),
    };

    setElement((prev) => [...prev, newElement]);

    console.log(newElement, "New Element");
  }

  return (
    <>
      <div className="flex flex-col items-center pl-5">
        <h1>Each session is 4x4 grid</h1>
        <div className="max-w-sm mx-auto">
          <div className="mb-5">
            <form onSubmit={handleSubmit}>
              <Label htmlFor="name">Your Session Name</Label>

              <Input
                type="text"
                id="name"
                name="name"
                placeholder="Home"
                required
              />

              <Label htmlFor="order">Your Session Order</Label>

              <Input
                type="number"
                id="order"
                name="order"
                placeholder="1"
                required
              />
              <Button type="submit">Submit Session</Button>
            </form>
          </div>

          <div className="mb-5 pt-2 overflow-auto">
            {/* Add Element Dialog */}

            <Dialog>
              {/* <DialogTrigger
              render={<Button type="button">Add Element</Button>}
            /> */}
              <DialogTrigger>Add Element</DialogTrigger>

              <DialogContent className="sm:max-w-sm max-h-[85dvh] overflow-y-auto">
                <form onSubmit={handleElementAdd}>
                  <DialogHeader>
                    <DialogTitle>Add New Element</DialogTitle>
                    <DialogDescription>
                      Add element in session
                    </DialogDescription>
                  </DialogHeader>

                  <FieldGroup>
                    <Field>
                      <Label htmlFor="rowstart">Row Start</Label>
                      <Input
                        id="rowstart"
                        name="rowstart"
                        type="number"
                        defaultValue="1"
                        required
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="rowend">Row End</Label>
                      <Input
                        id="rowend"
                        name="rowend"
                        type="number"
                        defaultValue="2"
                        required
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="colstart">Column Start</Label>
                      <Input
                        id="colstart"
                        name="colstart"
                        type="number"
                        defaultValue="1"
                        required
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="colend">Column End</Label>
                      <Input
                        id="colend"
                        name="colend"
                        type="number"
                        defaultValue="2"
                        required
                      />
                    </Field>

                    <RadioGroup
                      value={elementType}
                      onValueChange={setElementType}
                      className="w-fit"
                    >
                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="istext" id="r1" />
                        <Label htmlFor="r1">Is Text</Label>
                      </div>

                      <div className="flex items-center gap-3">
                        <RadioGroupItem value="isimage" id="r2" />
                        <Label htmlFor="r2">Is Image</Label>
                      </div>
                    </RadioGroup>
                  </FieldGroup>

                  <FieldGroup>
                    <Field>
                      <Label htmlFor="text">Text</Label>
                      <Input id="text" name="text" defaultValue="Hello World" />
                    </Field>

                    <Field>
                      <Label htmlFor="textblold">Text Bold</Label>
                      <Input
                        id="textblold"
                        name="textblold"
                        type="number"
                        defaultValue="700"
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="textcolor">Text Color</Label>
                      <Input id="textcolor" name="textcolor" />
                    </Field>

                    <Field>
                      <Label htmlFor="bgcolor">Background Color</Label>
                      <Input id="bgcolor" name="bgcolor" />
                    </Field>

                    <Field>
                      <Label htmlFor="textsize">Text Size</Label>
                      <Input
                        id="textsize"
                        name="textsize"
                        type="number"
                        defaultValue="16"
                      />
                    </Field>

                    <Field>
                      <Label htmlFor="imageurl">Image URL</Label>
                      <Input id="imageurl" name="imageurl" type="url" />
                    </Field>
                  </FieldGroup>

                  <DialogFooter>
                    <DialogClose>Cancel</DialogClose>

                    <Button type="submit">Save Element</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>

            {/* Show Elements */}

            <div className="mt-4 space-y-3">
              {element.map((ele, index) => (
                <div key={index} className="rounded border p-3">
                  <p>Element {index + 1}</p>

                  <p>
                    Row: {ele.rowstart} - {ele.rowend}
                  </p>

                  <p>
                    Column: {ele.colstart} - {ele.colend}
                  </p>

                  <p>Type: {ele.type}</p>
                  <p>Text: {ele.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
