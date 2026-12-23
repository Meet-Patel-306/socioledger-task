import { NextResponse, NextRequest } from "next/server";
import Navbar from "../../../model/Navbar";
import dbConnect from "../../../lib/mongodb";

export async function GET() {
  await dbConnect();
  // console.log("hello");
  try {
    const navbar = await Navbar.find({});
    // console.log(navbar);
    return NextResponse.json({ navbar });
  } catch (err) {
    return NextResponse.json({ msg: "Error come during fetch new tabs", err });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    // console.log("body ", body);
    const name = body.name;
    const url = body.url;
    if (!name || !url) {
      return NextResponse.json({ msg: "Tab name and url required" });
    }
    const newTabs = await Navbar.create(body);
    return NextResponse.json({ msg: "New tabs add", newTabs });
  } catch (err) {
    return NextResponse.json({ msg: "Error come during add new tabs", err });
  }
}
