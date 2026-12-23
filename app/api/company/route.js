import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const url = "https://goldapi.socioledger.com/api/public/company/online";
  try {
    const data = await fetch(url);
    return NextResponse.json({ data });
  } catch (err) {
    return NextResponse.json({ msg: "Error come", err });
  }
}
