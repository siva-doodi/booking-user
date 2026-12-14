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

const perks = [
  "Choose your doctor, service and time slot",
  "Get instant booking confirmation",
  "See and manage all your visits in one place",
];

const primaryBtn =
  "flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#134a8e] text-[15px] font-semibold text-white shadow-sm transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none";

export default function LoginModal({ open, onClose, onSuccess }) {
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
        className="relative my-auto grid w-full max-w-[780px] overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[5fr_6fr]"
      >
        {/* Brand panel (desktop only) */}
        <aside className="hidden flex-col justify-between bg-[#134a8e] p-8 text-white md:flex">
          <span className="text-2xl font-extrabold tracking-tight">Slotly</span>

          <div>
            <h3 className="text-2xl font-bold leading-snug">
              Book your doctor visit in under a minute
            </h3>

            <ul className="mt-6 space-y-3.5">
              {perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm text-white/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon d="M5 12l5 5 9-10" className="h-3 w-3" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-white/60">Trusted by patients and clinics across India</p>
        </aside>

        {/* Form panel */}
        <section className="relative flex flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8 sm:pt-6">
          <div className="flex items-center justify-between">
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

          <div className="mt-6 md:mt-10">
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
                    className={`h-12 w-full min-w-0 rounded-lg border text-center text-xl font-semibold text-slate-900 transition focus:outline-none focus:ring-2 sm:h-14 ${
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