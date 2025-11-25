import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { users } from "@/database/mongodb";

const secret = process.env.JWT_TOKEN;
export async function POST(req: NextRequest) {
  try {
    if (!secret) throw new Error("JWT token is missing in the Environment");
    const data = await req.json();
    const token = jwt.sign(data, secret);
    await users.insertOne(data);

    const res = NextResponse.json("Sign in successful");
    res.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (error) {
    
    const msg = error instanceof Error ? error.message : "Something went wrong";
    return NextResponse.json({ message: msg });
  }
}
