import { NextResponse } from "next/server";
import { COOKIE_NAME } from "../../../../lib/kairo-session";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/dashboard", request.url));
  response.cookies.delete(COOKIE_NAME);
  return response;
}
