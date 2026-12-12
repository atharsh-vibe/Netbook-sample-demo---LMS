import Link from "next/link";
import { EyeOff } from "lucide-react";
import { NetbookWordmark } from "@/components/brand";
import { FlowBar } from "@/components/flow-bar";
import { Button, Input } from "@/components/ui";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.69-.06-1.36-.18-2H12v3.78h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.31Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.97-.9 6.62-2.42l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.91A6.02 6.02 0 0 1 6.09 12c0-.66.11-1.3.32-1.91V7.5H3.07A10 10 0 0 0 2 12c0 1.61.38 3.14 1.07 4.5l3.34-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.97c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.93 5.5l3.34 2.59C7.2 7.73 9.4 5.97 12 5.97Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  return (
    <>
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left brand panel */}
        <div className="relative flex flex-col items-center justify-center bg-ink px-8 py-16">
          <NetbookWordmark size="text-[64px] sm:text-[92px]" />
          <p className="mt-4 text-[20px] font-bold tracking-[0.18em] text-white/90 sm:text-[24px]">
            LEARN AND GROW
          </p>
        </div>

        {/* Right form panel */}
        <div className="flex items-center justify-center bg-white px-6 py-14">
          <div className="w-full max-w-[420px] rounded-2xl border border-line p-8 shadow-card-sm">
            <h1 className="text-center text-[20px] font-semibold text-body">
              Welcome to
            </h1>
            <div className="mt-1 text-center">
              <NetbookWordmark size="text-[34px]" />
            </div>

            <form className="mt-8 space-y-4" action="/learn/dashboard">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-[13px] font-semibold text-body"
                >
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-[13px] font-semibold text-body"
                >
                  Password
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="pr-11"
                  />
                  <span className="absolute top-1/2 right-3 -translate-y-1/2 text-faint">
                    <EyeOff size={18} strokeWidth={1.7} />
                  </span>
                </div>
                <div className="mt-2 text-right">
                  <Link
                    href="/learn/dashboard"
                    className="text-[13px] font-semibold text-[#e08a00] transition hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
              </div>

              <Link href="/learn/dashboard" className="block">
                <Button full size="lg" variant="dark" className="mt-2">
                  Log In
                </Button>
              </Link>

              <div className="flex items-center gap-4 py-1">
                <span className="h-px flex-1 bg-line" />
                <span className="text-[13px] font-semibold text-body">OR</span>
                <span className="h-px flex-1 bg-line" />
              </div>

              <Link href="/learn/dashboard" className="block">
                <button
                  type="button"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#dfe3e8] bg-white text-[15px] font-semibold text-body transition hover:bg-line"
                >
                  <GoogleMark />
                  Google
                </button>
              </Link>
            </form>
          </div>
        </div>
      </div>

      <FlowBar />
    </>
  );
}
