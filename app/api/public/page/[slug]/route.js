import { NextResponse } from "next/server";
import dbConnect from "../../../../../lib/mongodb";
import Page from "../../../../../model/Page";
import Session from "../../../../../model/Session";

export async function GET({ params }) {
  // /api/public/page/about-us
  try {
    await dbConnect();

    const { slug } = await params;

    const page = await Page.findOne({
      slug,
      status: "published",
    });

    if (!page) {
      return NextResponse.json({ msg: "Page not found" });
    }

    const sessions = await Session.find({
      pageId: page._id,
      isActive: true,
    }).sort({ order: 1 });

    return NextResponse.json({
      data: {
        page,
        sessions,
      },
    });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to fetch page", error });
  }
}
