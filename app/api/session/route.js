import { NextResponse } from "next/server";
import mongoose from "mongoose";

import dbConnect from "../../../lib/mongodb";
import Session from "../../../model/Session";
import Page from "../../../model/Page";

export async function GET(req) {
  // /api/session?pageId=page_id&isActive=true
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);

    const pageId = searchParams.get("pageId");
    const isActive = searchParams.get("isActive");

    const filter = {};

    if (pageId) {
      if (!mongoose.isValidObjectId(pageId)) {
        return NextResponse.json(
          { success: false, message: "Invalid pageId" },
          { status: 400 },
        );
      }

      filter.pageId = pageId;
    }

    if (isActive !== null) {
      if (!["true", "false"].includes(isActive)) {
        return NextResponse.json({ message: "Invalid isActive filter" });
      }

      filter.isActive = isActive === "true";
    }

    const sessions = await Session.find(filter).sort({
      order: 1,
      createdAt: 1,
    });

    return NextResponse.json({
      count: sessions.length,
      data: sessions,
    });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch sessions", error });
  }
}

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    const {
      pageId,
      name,
      slug,
      description,
      order,
      isActive,
      content,
      settings,
    } = body;

    if (!pageId || !mongoose.isValidObjectId(pageId)) {
      return NextResponse.json({ message: "Valid pageId is required" });
    }

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ message: "Session name is required" });
    }

    if (order !== undefined && (!Number.isInteger(order) || order < 0)) {
      return NextResponse.json({ message: "Invalid session order" });
    }

    if (content !== undefined && !Array.isArray(content)) {
      return NextResponse.json({ message: "Content must be an array" });
    }

    const page = await Page.findById(pageId);

    if (!page) {
      return NextResponse.json({ message: "Parent page not found" });
    }

    const finalSlug = createSlug(slug || name);

    if (!finalSlug) {
      return NextResponse.json({ message: "Invalid session slug" });
    }

    const existingSession = await Session.findOne({
      pageId,
      slug: finalSlug,
    });

    if (existingSession) {
      return NextResponse.json({ message: "Session slug already exists" });
    }

    const session = await Session.create({
      pageId,
      name: name.trim(),
      slug: finalSlug,
      description: description || "",
      order: order ?? 0,
      isActive: isActive ?? true,
      content: content || [],
      settings: settings || {},
    });

    return NextResponse.json({
      message: "Session created successfully",
      data: session,
    });
  } catch (error) {
    return NextResponse.json({ message: "Failed to create session", error });
  }
}
