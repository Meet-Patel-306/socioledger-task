import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "../../../../lib/mongodb";
import Page from "../../../../model/Page";
import Session from "../../../../model/Session";

export async function GET({ params }) {
  // get preview page to show draft not need to public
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

    const sessions = await Session.find({ pageId }).sort({ order: 1 });

    return NextResponse.json({
      preview: true,
      data: { page, sessions },
    });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to preview page", error });
  }
}
