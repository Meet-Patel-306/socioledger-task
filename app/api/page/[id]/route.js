import { NextResponse } from "next/server";
import mongoose from "mongoose";

import dbConnect from "../../../../lib/mongodb";
import Page from "../../../../model/Page";

export async function GET(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ msg: "Invalid page ID" });
    }

    const page = await Page.findById(id);

    if (!page) {
      return NextResponse.json({ msg: "Page not found" });
    }

    return NextResponse.json({ data: page });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to fetch page", error });
  }
}
