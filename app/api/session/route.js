import { NextResponse, NextRequest } from "next/server";
import Session from "../../../model/Session";
import dbConnect from "../../../lib/mongodb";

export async function GET() {
  try {
    const sessionData = await Session.find({}).sort({ order: 1 });
    // console.log(navbar);
    return NextResponse.json({ sessionData });
  } catch (err) {
    return NextResponse.json({ msg: "Error come during fetch session", err });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    // console.log("body ", body);
    const name = body.name;
    if (!name) {
      return NextResponse.json({ msg: "Give all required values.", body });
    }
    const newSession = await Session.create(body);
    return NextResponse.json({ msg: "New session add", newSession });
  } catch (err) {
    return NextResponse.json({ msg: "Error come during add new session", err });
  }
}
