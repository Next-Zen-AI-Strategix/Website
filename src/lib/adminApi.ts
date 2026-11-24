import type { Job, Article } from "@/lib/supabase";

// Client-side helpers for the /admin portal. All calls go through /api/admin/db,
// which checks the httpOnly admin session cookie and uses the service-role key.
type Table = "jobs" | "articles" | "job_applications";

async function call<T>(body: Record<string, unknown>) {
  try {
    const res = await fetch("/api/admin/db", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    if (res.status === 401) window.dispatchEvent(new Event("admin-unauthorized"));
    return {
      data: (res.ok ? json.data : null) as T | null,
      error: res.ok ? null : { message: (json.error as string) ?? `Request failed (${res.status})` },
    };
  } catch {
    return { data: null as T | null, error: { message: "Network error" } };
  }
}

const select = <T>(table: Table, columns = "*") => call<T[]>({ op: "select", table, select: columns });
const insert = <T>(table: Table, values: object) => call<T>({ op: "insert", table, values });
const update = <T>(table: Table, id: string, values: object) => call<T>({ op: "update", table, id, values });
const remove = (table: Table, id: string) => call<null>({ op: "delete", table, id });

export const getApplications = <T>() =>
  select<T>("job_applications", "*, jobs (id, title, department, location, location_country)");
export const updateApplicationStatus = (id: string, status: string) => update("job_applications", id, { status });

export const getAllJobs = () => select<Job>("jobs");
export const createJob = (job: Omit<Job, "id" | "created_at" | "updated_at">) => insert<Job>("jobs", job);
export const updateJob = (id: string, updates: Partial<Job>) => update<Job>("jobs", id, updates);
export const deleteJob = (id: string) => remove("jobs", id);
export const toggleJobStatus = (id: string, isActive: boolean) => update<Job>("jobs", id, { is_active: isActive });

export const getAllArticles = () => select<Article>("articles");
export const createArticle = (article: Omit<Article, "id" | "created_at" | "updated_at">) => insert<Article>("articles", article);
export const updateArticle = (id: string, updates: Partial<Article>) => update<Article>("articles", id, updates);
export const deleteArticle = (id: string) => remove("articles", id);
export const toggleArticlePublished = (id: string, isPublished: boolean) =>
  update<Article>("articles", id, { is_published: isPublished });
export const toggleArticleFeatured = (id: string, featured: boolean) => update<Article>("articles", id, { featured });
