import { NextResponse } from "next/server";

import dbConnect from "../../../lib/mongodb";
import Page from "../../../model/Page";

import { ensureSuperTokensInit } from "../../../config/backend";
import { withSession } from "supertokens-node/nextjs";

function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

ensureSuperTokensInit();

// /api/page
export async function GET() {
  try {
    await dbConnect();
    const pages = await Page.find();
    return NextResponse.json({
      data: pages,
    });
  } catch (err) {
    return NextResponse.json({ message: "Failed to fetch pages", err });
  }
}

export async function POST(req) {
  return withSession(req, async (err, session) => {
    if (err) {
      return NextResponse.json(err, { status: 500 });
    }
    if (!session) {
      return NextResponse.json(
        { msg: "Authentication required" },
        { status: 401 },
      );
    }
    try {
      await dbConnect();
      const body = await req.json();
      // console.log("Body ", body);
      const { title, slug, data } = body;

      if (!title || typeof title !== "string" || !title.trim()) {
        return NextResponse.json({ msg: "Title is required" });
      }
      const finalSlug = createSlug(slug);
      if (!finalSlug) {
        return NextResponse.json({ msg: "Valid slug is required" });
      }
      if (!data || !data.root) {
        return NextResponse.json({ msg: "Page root data is required" });
      }

      const page = await Page.findOneAndUpdate(
        { slug: finalSlug },
        {
          $set: {
            title: title?.trim() || "Untitled Page",
            data,
          },
        },
        {
          returnDocument: "after",
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );
      // console.log("Page ", page);
      return NextResponse.json({
        msg: "Page created successfully",
        data: page,
      });
    } catch (error) {
      return NextResponse.json({ msg: "Failed to create page", error });
    }
  });
}
