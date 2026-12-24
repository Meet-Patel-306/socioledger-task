import { NextResponse } from "next/server";
import dbConnect from "../../../lib/mongodb";
import Element from "../../../model/Element";

// Fetch reusable templates
export async function GET(request) {
  // /api/element?type=image
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    if (type) {
      if (
        ![
          "container",
          "section",
          "heading",
          "text",
          "image",
          "button",
          "cards",
          "video",
        ].includes(type)
      ) {
        return NextResponse.json({ msg: "Invalid template type" });
      }
    }

    const elements = await Element.find({ type, isReusable: true }).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      count: elements.length,
      data: elements,
    });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to fetch templates", error });
  }
}

// Save a reusable template
export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { name, type, description, content, isReusable } = body;

    if (!name || typeof name !== "string") {
      return NextResponse.json({ msg: "Template name is required" });
    }

    if (!Array.isArray(content)) {
      return NextResponse.json({ msg: "Content must be an array" });
    }

    const element = await Element.create({
      name: name.trim(),
      type: type || "section",
      description: description || "",
      content,
      isReusable: isReusable ?? true,
      createdBy: session?.getUserId?.() || "",
    });

    return NextResponse.json({
      msg: "Template saved successfully",
      data: element,
    });
  } catch (error) {
    return NextResponse.json({ msg: "Failed to save template" });
  }
}
