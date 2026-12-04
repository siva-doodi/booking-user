import Link from "next/link";

export const metadata = {
  title: "Page not found | BookIt",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[60svh] w-full items-center justify-center  px-4 py-12 sm:px-6 sm:py-20 lg:min-h-[70svh]">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        {/* Big gradient 404 */}
        <p
          className="select-none bg-gradient-to-br from-[#1f4585] via-[#2a5aa8] to-[#7ea6e0] bg-clip-text text-[clamp(88px,26vw,168px)] font-extrabold leading-none tracking-tight text-transparent"
          aria-hidden="true"
        >
          404
        </p>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:mt-6 sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-base">
          Sorry, we could not find the page you are looking for.
        </p>

        <Link
          href="/"
          className="mt-7 flex h-12 w-full items-center justify-center rounded-md bg-[#134a8e] px-8 text-base font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-95 min-[480px]:w-auto"
        >
          Back to home
        </Link>

        <p className="mt-5 text-sm text-slate-500">
          Need help?{" "}
          <Link href="/contact" className="font-semibold text-[#134a8e] hover:underline">
            Contact us
          </Link>
        </p>
      </div>
    </main>
  );
}