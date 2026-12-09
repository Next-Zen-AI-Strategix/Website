import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";
import { isAdmin } from "@/lib/adminSession";

// Admin-only data access. Uses the service-role key, so RLS can stay closed to the public.
const TABLES = new Set(["jobs", "articles", "job_applications"]);

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { op, table, id, values, select } = await request.json();
    if (!TABLES.has(table)) {
      return NextResponse.json({ error: "Unknown table" }, { status: 400 });
    }
    if ((op === "update" || op === "delete") && !id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const db = getServiceSupabase().from(table);
    let result;
    switch (op) {
      case "select":
        result = await db.select(typeof select === "string" ? select : "*").order("created_at", { ascending: false });
        break;
      case "insert":
        result = await db.insert(values).select().single();
        break;
      case "update":
        result = await db.update({ ...values, updated_at: new Date().toISOString() }).eq("id", id).select().single();
        break;
      case "delete":
        result = await db.delete().eq("id", id);
        break;
      default:
        return NextResponse.json({ error: "Unknown operation" }, { status: 400 });
    }

    if (result.error) {
      console.error(`Admin ${op} on ${table} failed:`, result.error);
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }
    return NextResponse.json({ data: result.data });
  } catch (error) {
    console.error("Admin db error:", error);
    return NextResponse.json({ error: "Request failed" }, { status: 500 });
  }
}
