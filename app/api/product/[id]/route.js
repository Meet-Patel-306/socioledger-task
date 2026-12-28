import { NextResponse, NextRequest } from "next/server";

export async function GET(req, { params }) {
  const url = "https://goldapi.socioledger.com/api/public/designs/list/online";
  try {
    const { id } = await params;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const body = await res.json();
    const data = body.data;
    // console.log(body.data);
    const product = data.filter((prod) => prod.id === id);
    return NextResponse.json({ msg: "Product Data fetch", data: product });
  } catch (err) {
    return NextResponse.json({
      msg: "Error come during fetch product data.",
      err,
    });
  }
}
