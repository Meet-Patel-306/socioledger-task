import { NextResponse } from "next/server";
import mongoose from "mongoose";

import dbConnect from "../../../../lib/mongodb";
import Page from "../../../../model/Page";

export async function GET({ params }) {
  try {
    await dbConnect();
    const { slug } = await params;

    const page = await Page.findOne({ slug });

    if (!page) {
      return NextResponse.json({ msg: "Page not found" });
    }

    return NextResponse.json({ data: page });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to fetch page", error });
  }
}
