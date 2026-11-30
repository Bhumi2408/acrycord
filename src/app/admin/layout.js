export const metadata = {
  title: "Admin | Acrycord",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-svh bg-cream text-ink">{children}</div>;
}
