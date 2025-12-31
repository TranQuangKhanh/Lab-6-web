import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const apiKey = request.headers.get("x-api-key");
  // Allow other routes
  if (request.nextUrl.pathname === "/api/secret") {
    if (apiKey && apiKey === process.env.API_KEY) {
      return NextResponse.next();
    }
    return new NextResponse(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/api/secret",
};
