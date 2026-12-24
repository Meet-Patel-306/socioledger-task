import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "../../../../lib/mongodb";
import Page from "../../../../model/Page";
import Session from "../../../../model/Session";
import PageVersion from "../../../../model/PageVersion";

// Get version history
export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const pageId = searchParams.get("pageId");

    if (!pageId || !mongoose.Types.ObjectId.isValid(pageId)) {
      return NextResponse.json({ message: "Valid pageId is required" });
    }

    const versions = await PageVersion.find({ pageId })
      .sort({ version: -1 })
      .select("snapshot");

    return NextResponse.json({
      success: true,
      count: versions.length,
      data: versions,
    });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch versions", error });
  }
}

// Save a new version snapshot
export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { pageId, note } = body;

    if (!mongoose.Types.ObjectId.isValid(pageId)) {
      return NextResponse.json({ message: "Invalid page ID" });
    }

    const page = await Page.findById(pageId);

    if (!page) {
      return NextResponse.json({ message: "Page not found" });
    }

    const sessions = await Session.find({ pageId }).sort({ order: 1 });

    const lastVersion = await PageVersion.findOne({ pageId })
      .sort({ version: -1 })
      .select("version");

    const nextVersion = (lastVersion?.version || 0) + 1;

    const version = await PageVersion.create({
      pageId,
      version: nextVersion,
      snapshot: {
        page,
        sessions,
      },
      note: note || "",
      createdBy: session?.getUserId?.() || "",
    });

    return NextResponse.json({
      message: "Page version saved",
      data: version,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to save page version", error },
      { status: 500 },
    );
  }
}
