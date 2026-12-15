"use client";

import useLogin from "@/hook/useLogin";

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 animate-spin" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Icon({ d, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const DAYS = [
  { d: "Mon", n: 14 },
  { d: "Tue", n: 15 },
  { d: "Wed", n: 16 },
  { d: "Thu", n: 17 },
  { d: "Fri", n: 18 },
];
const SLOTS = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM"];

/* Booking preview drawn with CSS, so no image file is needed. */
function BookingPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
      <div className="rounded-2xl bg-white p-4 text-slate-800 shadow-xl">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef3fb] text-[#134a8e]">
            <Icon d="M12 5v14M5 12h14" />
          </span>
          <div>
            <p className="text-sm font-bold leading-tight">General Physician</p>
            <p className="text-xs text-slate-500">30 min consultation</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-5 gap-1.5">
          {DAYS.map((day, i) => (
            <div
              key={day.d}
              className={`rounded-lg py-1.5 text-center ${
                i === 2 ? "bg-[#134a8e] text-white" : "bg-slate-50 text-slate-600"
              }`}
            >
              <p className="text-[10px] font-medium opacity-80">{day.d}</p>
              <p className="text-sm font-bold">{day.n}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {SLOTS.map((slot, i) => (
            <span
              key={slot}
              className={`rounded-md border py-1.5 text-center text-[11px] font-medium ${
                i === 2
                  ? "border-[#134a8e] bg-[#eef3fb] text-[#134a8e]"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              {slot}
            </span>
          ))}
        </div>

        <div className="mt-4 flex h-9 items-center justify-center rounded-lg bg-[#134a8e] text-xs font-semibold text-white">
          Confirm booking
        </div>
      </div>

      {/* Floating confirmation */}
      <div className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-lg">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
          <Icon d="M5 12l5 5 9-10" className="h-3 w-3" />
        </span>
        Booking confirmed
      </div>
    </div>
  );
}

const primaryBtn =
  "flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#134a8e] text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none";

/**
 * bannerSrc (optional): path to your own banner image.
 * Without it, the booking preview above is shown.
 */
export default function LoginModal({ open, onClose, onSuccess, bannerSrc }) {
  const {
    step,
    phone,
    otp,
    error,
    loading,
    seconds,
    phoneRef,
    otpRefs,
    otpLength,
    handlePhoneChange,
    sendOtp,
    handleOtpChange,
    handleOtpKeyDown,
    handleOtpPaste,
    submitOtp,
    resendOtp,
    changeNumber,
  } = useLogin({ open, onClose, onSuccess });

  if (!open) return null;

  const isPhoneStep = step === "phone";

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="relative my-auto grid w-full max-w-[400px] overflow-hidden rounded-2xl bg-white shadow-2xl md:min-h-[500px] md:max-w-[840px] md:grid-cols-[1.05fr_1fr]"
      >
        {/* Left: banner (desktop only) */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#134a8e] p-8 text-white md:flex">
          {bannerSrc ? (
            <>
              <img src={bannerSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b2d57]/90 via-[#0b2d57]/30 to-[#0b2d57]/50" />
            </>
          ) : (
            <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-white/[0.07]" />
          )}

          <span className="relative text-2xl font-extrabold tracking-tight">BookIt</span>

          {!bannerSrc && (
            <div className="relative my-6">
              <BookingPreview />
            </div>
          )}

          <div className="relative">
            <h3 className="text-xl font-bold leading-snug">Book appointments in a few taps</h3>
            <p className="mt-1.5 text-sm text-white/75">
              Pick a service, choose a time and get instant confirmation.
            </p>
          </div>
        </aside>

        {/* Right: form */}
        <section className="relative flex flex-col justify-center px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8 sm:pt-6">
          <div className="flex items-center justify-between md:absolute md:inset-x-8 md:top-6">
            {isPhoneStep ? (
              <span className="text-xl font-extrabold tracking-tight text-[#134a8e] md:invisible">
                BookIt
              </span>
            ) : (
              <button
                type="button"
                onClick={changeNumber}
                className="-ml-1 flex items-center gap-1 rounded-md py-1 pr-2 text-sm font-medium text-slate-600 hover:text-[#134a8e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40"
              >
                <Icon d="M15 18l-6-6 6-6" className="h-4 w-4" />
                Back
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mr-2 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40"
            >
              <Icon d="M6 6l12 12M18 6 6 18" />
            </button>
          </div>

          <div className="mt-6 md:mt-0">
            <h2 id="login-title" className="text-2xl font-bold tracking-tight text-slate-900">
              {isPhoneStep ? "Login or sign up" : "Verify your number"}
            </h2>

            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              {isPhoneStep ? (
                "Enter your mobile number and we will send you an OTP."
              ) : (
                <>
                  Enter the {otpLength}-digit code sent to{" "}
                  <span className="font-semibold text-slate-800">
                    +91 {phone.slice(0, 5)} {phone.slice(5)}
                  </span>
                </>
              )}
            </p>
          </div>

          {isPhoneStep ? (
            <form onSubmit={sendOtp} noValidate className="mt-7">
              <label htmlFor="login-phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                Mobile number
              </label>

              <div
                className={`flex h-12 items-center overflow-hidden rounded-lg border bg-white transition focus-within:ring-2 ${
                  error
                    ? "border-rose-400 focus-within:ring-rose-200"
                    : "border-slate-300 focus-within:border-[#134a8e] focus-within:ring-[#134a8e]/20"
                }`}
              >
                <span className="flex h-full items-center border-r border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-slate-600">
                  +91
                </span>
                <input
                  id="login-phone"
                  ref={phoneRef}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={phone}
                  onChange={(event) => handlePhoneChange(event.target.value)}
                  placeholder="10-digit number"
                  aria-invalid={!!error}
                  className="h-full w-full min-w-0 bg-transparent px-3.5 text-base tracking-wide text-slate-900 placeholder:text-sm placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              {error && <p className="mt-2 text-[13px] font-medium text-rose-600">{error}</p>}

              <button type="submit" disabled={phone.length !== 10 || loading} className={`${primaryBtn} mt-5`}>
                {loading ? <Spinner /> : "Get OTP"}
              </button>

              <p className="mt-5 text-xs leading-relaxed text-slate-500">
                By continuing, you agree to our{" "}
                <a href="/terms" className="font-medium text-slate-700 underline underline-offset-2 hover:text-[#134a8e]">
                  Terms of use
                </a>{" "}
                and{" "}
                <a href="/privacy" className="font-medium text-slate-700 underline underline-offset-2 hover:text-[#134a8e]">
                  Privacy policy
                </a>
                .
              </p>
            </form>
          ) : (
            <form onSubmit={submitOtp} noValidate className="mt-7">
              <div className="flex justify-between gap-2" onPaste={handleOtpPaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      otpRefs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    aria-label={`OTP digit ${index + 1}`}
                    value={digit}
                    onChange={(event) => handleOtpChange(index, event.target.value)}
                    onKeyDown={(event) => handleOtpKeyDown(index, event)}
                    onFocus={(event) => event.target.select()}
                    className={`h-12 w-full min-w-0 rounded-lg border text-center text-xl font-semibold text-slate-900 transition focus:outline-none focus:ring-2 sm:h-12 ${
                      error
                        ? "border-rose-400 bg-white focus:ring-rose-200"
                        : digit
                          ? "border-[#134a8e] bg-[#f3f7fd] focus:ring-[#134a8e]/20"
                          : "border-slate-300 bg-white focus:border-[#134a8e] focus:ring-[#134a8e]/20"
                    }`}
                  />
                ))}
              </div>

              {error && <p className="mt-2 text-[13px] font-medium text-rose-600">{error}</p>}

              <button
                type="submit"
                disabled={otp.join("").length !== otpLength || loading}
                className={`${primaryBtn} mt-5`}
              >
                {loading ? <Spinner /> : "Verify and continue"}
              </button>

              <p className="mt-5 text-sm text-slate-500">
                {seconds > 0 ? (
                  <>
                    Resend OTP in{" "}
                    <span className="font-semibold tabular-nums text-slate-700">
                      0:{String(seconds).padStart(2, "0")}
                    </span>
                  </>
                ) : (
                  <>
                    Did not get the OTP?{" "}
                    <button
                      type="button"
                      onClick={resendOtp}
                      disabled={loading}
                      className="font-semibold text-[#134a8e] hover:underline disabled:opacity-50"
                    >
                      Resend OTP
                    </button>
                  </>
                )}
              </p>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}