import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "../../../../lib/mongodb";
import Session from "../../../../model/Session";

export async function GET({ params }) {
  try {
    await dbConnect();

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ message: "Invalid session ID" });
    }

    const session = await Session.findById(id);

    if (!session) {
      return NextResponse.json({ message: "Session not found" });
    }

    return NextResponse.json({ data: session });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch session", error });
  }
}
