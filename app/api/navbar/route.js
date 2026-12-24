import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Navbar from "../../../model/Navbar";
import Page from "../../../model/Page";

export async function GET(req) {
  try {
    await dbConnect();

    const navbar = await Navbar.find()
      .populate("pageId", "title slug status")
      .sort({ order: 1 });

    return NextResponse.json({
      success: true,
      count: navbar.length,
      data: navbar,
    });
  } catch (err) {
    return NextResponse.json({ msg: "Failed to fetch navbar", err });
  }
}

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();
    const { name, url, pageId, linkType, order, isActive, openInNewTab } = body;

    if (!name || typeof name !== "string") {
      return NextResponse.json({ msg: "Name is required" });
    }

    const type = linkType || "internal";

    if (type === "internal") {
      if (!pageId) {
        return NextResponse.json({
          msg: "pageId is required for internal links",
        });
      }

      const page = await Page.findById(pageId);
      if (!page) {
        return NextResponse.json({ msg: "Page not found" });
      }
    } else if (type === "external" && !url) {
      return NextResponse.json({
        msg: "URL is required for external links",
      });
    }

    const navbar = await Navbar.create({
      name: name.trim(),
      url: url || "",
      pageId: type === "internal" ? pageId : null,
      linkType: type,
      order: Number.isInteger(order) ? order : 0,
      isActive: isActive ?? true,
      openInNewTab: openInNewTab ?? false,
    });

    return NextResponse.json({ data: navbar });
  } catch (error) {
    console.error("Navbar POST:", error);
    return NextResponse.json({ msg: "Failed to create navbar item" });
  }
}
