"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, EyeOff, Lock } from "lucide-react";

export default function NewPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const showMismatch =
    confirm.length > 0 && password.length > 0 && password !== confirm;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password || !confirm || password !== confirm) return;
    // Hook your API here
  };

  const inputClassName =
    "w-full rounded-xl border border-white/15 bg-zinc-900 py-3.5 pl-11 pr-12 text-base text-white outline-none transition placeholder:text-zinc-500 focus:border-cyan-500/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 sm:text-sm";

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 55% at 50% -10%, rgba(9, 172, 228, 0.35), transparent 55%),
            radial-gradient(ellipse 60% 40% at 100% 50%, rgba(9, 172, 228, 0.12), transparent 50%),
            radial-gradient(ellipse 50% 35% at 0% 80%, rgba(14, 183, 0, 0.08), transparent 45%)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5 py-14 sm:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="relative mb-6 h-[175px] w-[220px] sm:h-[175px] sm:w-[260px]">
            <Image
              src="/images/logo-w 1.png"
              alt="Full Power"
              fill
              className="object-contain object-center drop-shadow-[0_0_28px_rgba(9,172,228,0.25)]"
              priority
            />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-cyan-400/90">
            Secure access
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Create new password
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
            Enter the same password twice to confirm. You&apos;ll use it to sign
            in next time.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-[0_0_0_1px_rgba(9,172,228,0.06),0_24px_80px_-24px_rgba(0,0,0,0.9)] sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-zinc-200"
              >
                New password
              </label>
              <div className="relative isolate">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/2 text-zinc-500"
                  aria-hidden
                />
                <input
                  id="password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClassName}
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-lg p-1 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-300"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="confirm"
                className="mb-2 block text-sm font-medium text-zinc-200"
              >
                Confirm password
              </label>
              <div className="relative isolate">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/2 text-zinc-500"
                  aria-hidden
                />
                <input
                  id="confirm"
                  name="confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className={inputClassName}
                  placeholder="Confirm new password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-lg p-1 text-zinc-500 transition hover:bg-white/5 hover:text-zinc-300"
                  aria-label={
                    showConfirm
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirm ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
              {showMismatch && (
                <p className="mt-2 text-xs text-red-400">
                  Passwords do not match.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="group relative mt-2 w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#09ACE4] to-[#0a8eb8] py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(9,172,228,0.35)] transition hover:shadow-[0_0_32px_rgba(9,172,228,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <span className="relative z-10">Update password</span>
              <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover:opacity-100" />
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} Full Power. All rights reserved.
        </p>
      </div>
    </main>
  );
}
