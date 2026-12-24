import { NextResponse } from "next/server";

import dbConnect from "../../../lib/mongodb";
import Page from "../../../model/Page";

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// /api/page?status=published
export async function GET(req) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);

    const status = searchParams.get("status");
    const search = searchParams.get("search");

    const filter = {};

    if (status) {
      if (!["draft", "published", "archived"].includes(status)) {
        return NextResponse.json({ message: "Invalid status filter" });
      }
      filter.status = status;
    }

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const pages = await Page.find(filter).sort({ order: 1, createdAt: -1 });

    return NextResponse.json({
      count: pages.length,
      data: pages,
    });
  } catch (err) {
    return NextResponse.json({ message: "Failed to fetch pages", err });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();

    const { title, slug, description, status, isHomePage, order } = body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return NextResponse.json({ msg: "Title is required" });
    }
    const finalSlug = createSlug(slug);
    if (!finalSlug) {
      return NextResponse.json({ msg: "Valid slug is required" });
    }

    const allowedStatuses = ["draft", "published", "archived"];

    if (status && !allowedStatuses.includes(status)) {
      return NextResponse.json({ msg: "Invalid page status" });
    }

    const existingPage = await Page.findOne({
      slug: finalSlug,
    });

    if (existingPage) {
      return NextResponse.json({ msg: "Page slug already exists" });
    }

    const pageData = {
      title: title.trim(),
      slug: finalSlug,
      description: description || "",
      status: status || "draft",
      isHomePage: Boolean(isHomePage),
      order: Number.isInteger(order) ? order : 0,
      publishedAt: status === "published" ? new Date() : null,
    };

    // Only one homepage should exist.
    if (pageData.isHomePage) {
      await Page.updateMany(
        { isHomePage: true },
        { $set: { isHomePage: false } },
      );
    }

    const page = await Page.create(pageData);

    return NextResponse.json({
      msg: "Page created successfully",
      data: page,
    });
  } catch (err) {
    return NextResponse.json({ msg: "Failed to create page", err });
  }
}
