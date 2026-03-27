"use client";
import { useState, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "/admin";

  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (data.ok) {
        router.push(from);
        router.refresh();
      } else {
        setError(data.error ?? "Incorrect password");
        setPassword("");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#1a1208] flex items-center justify-center px-4">
      {/* Background watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-display font-black text-white leading-none opacity-[0.03]"
          style={{ fontSize: "clamp(100px, 20vw, 280px)" }}
        >
          ADMIN
        </span>
      </div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#c8a96e]/10 border border-[#c8a96e]/30 rounded-2xl mb-4">
            <Lock size={22} className="text-[#c8a96e]" />
          </div>
          <h1 className="font-display text-2xl font-black text-white">Admin Access</h1>
          <p className="text-[#7a6e60] text-sm mt-1">Threads &amp; Co. — Product Manager</p>
        </div>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Error */}
            {error && (
              <div className="flex items-center gap-2.5 bg-[#b5451b]/15 border border-[#b5451b]/30 text-[#f4896a] text-sm px-4 py-3 rounded-lg">
                <AlertCircle size={15} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Password field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-[2.5px] uppercase text-[#7a6e60]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  autoFocus
                  className="w-full bg-white/5 border border-white/15 text-white placeholder:text-white/20 rounded-lg px-4 py-3 pr-11 text-sm focus:outline-none focus:border-[#c8a96e]/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a6e60] hover:text-white transition-colors"
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !password}
              className="w-full bg-[#c8a96e] text-[#1a1208] font-bold text-sm tracking-wider uppercase py-3.5 rounded-lg hover:bg-[#d4b87a] transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Verifying…
                </>
              ) : (
                <>
                  <Lock size={14} /> Enter Admin Panel
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[#4a4035] text-xs mt-5">
          Threads &amp; Co. · Admin Panel · Secure Access
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
