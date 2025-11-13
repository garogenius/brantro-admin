import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { token } = await req.json();

  const res = NextResponse.json({ success: true });

  res.cookies.set("screensy-token", token, {
    httpOnly: false, // set true if you want server-only
    secure: true,
    sameSite: "strict",
    path: "/",
  });

  return res;
}
