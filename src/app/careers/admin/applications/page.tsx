import { redirect } from "next/navigation";

// Legacy admin view (read applications with the browser key). RLS no longer allows that; use /admin.
export default function AdminApplicationsRedirect() {
  redirect("/admin");
}
