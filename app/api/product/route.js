import { NextResponse, NextRequest } from "next/server";

export async function GET() {
  const url = "https://goldapi.socioledger.com/api/public/designs/list/online";
  try {
    const data = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const body = await data.json();
    // console.log(body.data);
    return NextResponse.json({ msg: "Product Data fetch", data: body.data });
  } catch (err) {
    return NextResponse.json({
      msg: "Error come during fetch product data.",
      err,
    });
  }
}
