import Image from "next/image";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="grid min-h-svh place-items-center px-5 py-16">
      <div className="w-full max-w-sm">
        <Image
          src="/logo.webp"
          alt="Acrycord"
          width={4328}
          height={776}
          priority
          className="mx-auto h-auto w-52"
        />
        <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
          <span aria-hidden className="block h-1 bg-strands" />
          <div className="p-7">
            <h1 className="font-serif text-3xl text-ink">Admin login</h1>
            <p className="mt-1 text-sm text-ink/60">Manage colours, products and contact details.</p>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
