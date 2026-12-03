
"use client";

import { useEffect, useRef, useState } from "react";

const RESEND_SECONDS = 30;
const OTP_LENGTH = 6;

/* Demo API calls. Replace with your real endpoints */
const requestOtp = (phone) =>
  new Promise((resolve) => setTimeout(resolve, 800));

const verifyOtp = (phone, otp) =>
  new Promise((resolve, reject) =>
    setTimeout(
      () =>
        otp === "000000"
          ? reject(new Error("Incorrect OTP. Please try again."))
          : resolve({ phone }),
      800
    )
  );

const formatPhone = (p) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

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

export default function LoginModal({ open, onClose, onSuccess }) {
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const phoneRef = useRef(null);
  const otpRefs = useRef([]);

  /* Reset everything when popup closes */
  useEffect(() => {
    if (open) return;

    setStep("phone");
    setPhone("");
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
    setLoading(false);
    setSeconds(0);
  }, [open]);

  /* Lock page scroll and close on Escape */
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  /* Focus input */
  useEffect(() => {
    if (!open) return;

    const t = setTimeout(() => {
      if (step === "phone") {
        phoneRef.current?.focus();
      } else {
        otpRefs.current[0]?.focus();
      }
    }, 60);

    return () => clearTimeout(t);
  }, [open, step]);

  /* Resend countdown */
  useEffect(() => {
    if (step !== "otp" || seconds <= 0) return;

    const t = setTimeout(() => {
      setSeconds((s) => s - 1);
    }, 1000);

    return () => clearTimeout(t);
  }, [step, seconds]);

  if (!open) return null;

  /* Send OTP */
  const sendOtp = async (e) => {
    e?.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await requestOtp(phone);

      setOtp(Array(OTP_LENGTH).fill(""));
      setSeconds(RESEND_SECONDS);
      setStep("otp");
    } catch {
      setError("Could not send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* Fill OTP */
  const fillOtp = (text) => {
    const digits = text.replace(/\D/g, "").slice(0, OTP_LENGTH).split("");
    const next = Array(OTP_LENGTH).fill("");

    digits.forEach((d, i) => {
      next[i] = d;
    });

    setOtp(next);
    setError("");

    otpRefs.current[
      Math.min(digits.length, OTP_LENGTH - 1)
    ]?.focus();
  };

  /* OTP input change */
  const onOtpChange = (i, e) => {
    const raw = e.target.value.replace(/\D/g, "");

    if (raw.length >= 3) {
      return fillOtp(raw);
    }

    const digit = raw.slice(-1);

    setOtp((o) =>
      o.map((v, idx) => (idx === i ? digit : v))
    );

    setError("");

    if (digit && i < OTP_LENGTH - 1) {
      otpRefs.current[i + 1]?.focus();
    }
  };

  /* OTP keyboard navigation */
  const onOtpKeyDown = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) {
      otpRefs.current[i - 1]?.focus();

      setOtp((o) =>
        o.map((v, idx) => (idx === i - 1 ? "" : v))
      );
    }

    if (e.key === "ArrowLeft" && i > 0) {
      otpRefs.current[i - 1]?.focus();
    }

    if (e.key === "ArrowRight" && i < OTP_LENGTH - 1) {
      otpRefs.current[i + 1]?.focus();
    }
  };

  /* OTP paste */
  const onOtpPaste = (e) => {
    e.preventDefault();
    fillOtp(e.clipboardData.getData("text"));
  };

  /* Verify OTP */
  const submitOtp = async (e) => {
    e.preventDefault();

    const code = otp.join("");

    if (code.length < OTP_LENGTH) {
      setError(`Enter the ${OTP_LENGTH}-digit OTP`);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const result = await verifyOtp(phone, code);

      onSuccess?.(result);
      onClose?.();
    } catch (err) {
      setError(err.message || "Incorrect OTP. Please try again.");
      setOtp(Array(OTP_LENGTH).fill(""));
      otpRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  /* Resend OTP */
  const resend = async () => {
    if (seconds > 0 || loading) return;

    setLoading(true);

    try {
      await requestOtp(phone);

      setOtp(Array(OTP_LENGTH).fill(""));
      setError("");
      setSeconds(RESEND_SECONDS);
      otpRefs.current[0]?.focus();
    } catch {
      setError("Could not resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* Change phone number */
  const changeNumber = () => {
    setStep("phone");
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
  };

  const primaryBtn =
    "flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#134a8e] text-base font-semibold text-white transition hover:bg-[#0f3b72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#134a8e]/40 focus-visible:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-slate-300";

  return (
    /* Centered overlay - Mobile and Desktop */
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4"
      onMouseDown={(e) =>
        e.target === e.currentTarget && onClose?.()
      }
    >
      {/* Modal */}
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
              : `We sent a ${OTP_LENGTH}-digit OTP to ${formatPhone(phone)}.`}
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
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, ""));
                    setError("");
                  }}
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
                onPaste={onOtpPaste}
              >
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => (otpRefs.current[i] = el)}
                    type="text"
                    inputMode="numeric"
                    autoComplete={i === 0 ? "one-time-code" : "off"}
                    aria-label={`OTP digit ${i + 1}`}
                    value={digit}
                    onChange={(e) => onOtpChange(i, e)}
                    onKeyDown={(e) => onOtpKeyDown(i, e)}
                    onFocus={(e) => e.target.select()}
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
                disabled={otp.join("").length !== OTP_LENGTH || loading}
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
                      onClick={resend}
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
