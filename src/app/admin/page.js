import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { readSiteData } from "@/lib/site-data";
import { logout } from "./actions";
import AdminPanel from "./AdminPanel";

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center text-ink/60">Loading…</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  await requireAdmin();
  let data = null;
  try {
    data = await readSiteData();
  } catch (err) {
    // e.g. a wrong MONGODB_URI, or the database not reachable from the host
    console.error("Admin could not load site data:", err);
  }

  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
          <div className="flex items-center gap-3">
            <Image src="/logo.webp" alt="Acrycord" width={4328} height={776} className="h-auto w-36" />
            <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brand">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" target="_blank" className="btn btn-outline px-4 py-2 text-sm">
              View site
            </Link>
            <form action={logout}>
              <button type="submit" className="btn px-4 py-2 text-sm text-ink/70 hover:text-ink">
                Log out
              </button>
            </form>
          </div>
        </div>
        <span aria-hidden className="block h-[2px] bg-strands" />
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        {data ? (
          <AdminPanel data={data} />
        ) : (
          <p className="rounded-2xl bg-white px-5 py-4 text-sm text-red-700 ring-1 ring-red-200">
            Could not load the site content. If this is the live site, check that MONGODB_URI is set correctly in the hosting settings and that MongoDB Atlas allows connections from the host (Network Access).
          </p>
        )}
      </main>
    </>
  );
}
