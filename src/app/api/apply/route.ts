import { NextRequest, NextResponse } from "next/server";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getServiceSupabase } from "@/lib/supabase";

// Fields the client must never set itself
const PROTECTED_FIELDS = ["id", "user_id", "status", "resume_url", "created_at", "updated_at"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { recaptchaToken, resume_path, ...applicationData } = body;

    // Verify reCAPTCHA token
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "reCAPTCHA verification is required" },
        { status: 400 }
      );
    }

    const isHuman = await verifyRecaptcha(recaptchaToken, 0.5);
    if (!isHuman) {
      return NextResponse.json(
        { error: "reCAPTCHA verification failed. Please try again." },
        { status: 400 }
      );
    }

    // Candidate must be signed in; identity comes from their Supabase access token
    const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
    if (!token) {
      return NextResponse.json({ error: "Please sign in again to apply." }, { status: 401 });
    }
    const db = getServiceSupabase();
    const { data: { user } } = await db.auth.getUser(token);
    if (!user) {
      return NextResponse.json({ error: "Please sign in again to apply." }, { status: 401 });
    }

    for (const field of PROTECTED_FIELDS) delete applicationData[field];

    // Resume was uploaded by the candidate under their own user id; sign it here (bucket is private)
    let resume_url: string | undefined;
    if (typeof resume_path === "string" && resume_path.startsWith(`${user.id}-`)) {
      const { data } = await db.storage.from("resumes").createSignedUrl(resume_path, 60 * 60 * 24 * 365);
      resume_url = data?.signedUrl;
    }

    const { error } = await db
      .from("job_applications")
      .insert({ ...applicationData, user_id: user.id, resume_url });

    if (error) {
      console.error("Application insert error:", error);
      return NextResponse.json(
        { error: "There was an error submitting your application. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Application submission error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
