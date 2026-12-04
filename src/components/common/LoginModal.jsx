"use client";

import useLogin from "@/hook/useLogin";

function Spinner() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 animate-spin"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const primaryBtn =
  "flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#134a8e] text-base font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300";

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

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4"
      onMouseDown={(event) =>
        event.target === event.currentTarget && onClose?.()
      }
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-[420px] overflow-y-auto rounded-xl bg-white shadow-2xl"
      >
        {/* Brand Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1f4585] via-[#2a5aa8] to-[#5485d1] px-5 pb-6 pt-5 text-white sm:px-7">
          <div className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-white/10 blur-xl" />

          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-black/10 blur-2xl" />

          <div className="relative flex items-start justify-between">
            <span className="text-2xl font-extrabold leading-none tracking-tight">
              Book<span className="text-[#c5d7f5]">I</span>t
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="-mr-1 -mt-1 flex h-9 w-9 items-center justify-center rounded-md text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <h2
            id="login-title"
            className="relative mt-5 text-xl font-bold tracking-tight sm:text-2xl"
          >
            {step === "phone"
              ? "Login or sign up"
              : "Verify your number"}
          </h2>

          <p className="relative mt-1 text-sm text-white/80">
            {step === "phone"
              ? "Enter your mobile number to continue."
              : `We sent a ${otpLength}-digit OTP to +91 ${phone.slice(0, 5)} ${phone.slice(5)}.`}
          </p>
        </div>

        {/* Modal Body */}
        <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-7 sm:pb-7 sm:pt-6">
          {step === "phone" ? (
            <form onSubmit={sendOtp} noValidate>
              <label
                htmlFor="login-phone"
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Mobile number
              </label>

              <div className="flex">
                <span className="flex h-12 items-center rounded-l-md border border-r-0 border-[#d5d5d5] bg-slate-50 px-3.5 text-sm font-semibold text-slate-600">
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
                  onChange={(event) =>
                    handlePhoneChange(event.target.value)
                  }
                  placeholder="10-digit mobile number"
                  aria-invalid={!!error}
                  className={`h-12 w-full min-w-0 rounded-r-md border bg-white px-3.5 text-base tracking-wide text-slate-900 placeholder:text-sm placeholder:tracking-normal placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    error
                      ? "border-rose-400 focus:ring-rose-200"
                      : "border-[#d5d5d5] focus:border-[#134a8e] focus:ring-[#134a8e]/30"
                  }`}
                />
              </div>

              {error && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={phone.length !== 10 || loading}
                className={`${primaryBtn} mt-5`}
              >
                {loading ? <Spinner /> : "Get OTP"}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                By continuing, you agree to our{" "}
                <a
                  href="/terms"
                  className="font-semibold text-[#134a8e] hover:underline"
                >
                  Terms of use
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="font-semibold text-[#134a8e] hover:underline"
                >
                  Privacy policy
                </a>
                .
              </p>
            </form>
          ) : (
            <form onSubmit={submitOtp} noValidate>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  Enter OTP
                </span>

                <button
                  type="button"
                  onClick={changeNumber}
                  className="text-sm font-semibold text-[#134a8e] hover:underline"
                >
                  Change number
                </button>
              </div>

              <div
                className="mt-2 flex justify-between gap-2"
                onPaste={handleOtpPaste}
              >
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
                    onChange={(event) =>
                      handleOtpChange(index, event.target.value)
                    }
                    onKeyDown={(event) =>
                      handleOtpKeyDown(index, event)
                    }
                    onFocus={(event) => event.target.select()}
                    className={`h-12 w-full min-w-0 rounded-md border bg-white text-center text-xl font-bold text-slate-900 focus:outline-none focus:ring-2 sm:h-14 ${
                      error
                        ? "border-rose-400 focus:ring-rose-200"
                        : digit
                          ? "border-[#134a8e] bg-[#f3f7fd] focus:ring-[#134a8e]/30"
                          : "border-[#d5d5d5] focus:border-[#134a8e] focus:ring-[#134a8e]/30"
                    }`}
                  />
                ))}
              </div>

              {error && (
                <p className="mt-2 text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={otp.join("").length !== otpLength || loading}
                className={`${primaryBtn} mt-5`}
              >
                {loading ? <Spinner /> : "Verify and continue"}
              </button>

              <p className="mt-4 text-center text-sm text-slate-500">
                {seconds > 0 ? (
                  <>
                    Resend OTP in{" "}
                    <span className="font-semibold text-slate-700">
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
        </div>
      </div>
    </div>
  );
}