import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, createSessionCookie, isAdmin, safeEqual } from "@/lib/adminSession";

// Is the current browser logged in?
export async function GET(request: NextRequest) {
  return NextResponse.json({ authenticated: isAdmin(request) });
}

// Log in: check credentials, set signed httpOnly session cookie
export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminUsername || !adminPassword || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ success: false, error: "Server configuration error" }, { status: 500 });
    }

    if (safeEqual(String(username ?? ""), adminUsername) && safeEqual(String(password ?? ""), adminPassword)) {
      const response = NextResponse.json({ success: true });
      response.cookies.set(createSessionCookie());
      return response;
    }

    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
  } catch {
    return NextResponse.json({ success: false, error: "Authentication failed" }, { status: 500 });
  }
}

// Log out
export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set({ name: ADMIN_COOKIE, value: "", path: "/api/admin", maxAge: 0 });
  return response;
}
