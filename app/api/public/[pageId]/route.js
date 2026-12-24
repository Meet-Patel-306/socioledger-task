import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "../../../../lib/mongodb";
import Page from "../../../../model/Page";

export async function POST({ params }) {
  // publishes a page
  try {
    await dbConnect();

    const { pageId } = await params;

    if (!mongoose.Types.ObjectId.isValid(pageId)) {
      return NextResponse.json({ msg: "Invalid page ID" });
    }

    const page = await Page.findById(pageId);

    if (!page) {
      return NextResponse.json({ msg: "Page not found" });
    }
    page.status = "published";
    page.publishedAt = new Date();
    await page.save();

    return NextResponse.json({
      msg: "Page published successfully",
      data: page,
    });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to publish page" });
  }
}
