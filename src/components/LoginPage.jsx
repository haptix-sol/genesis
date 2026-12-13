import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import Logo from "../assets/img1.png";

const DEMO_EMAIL = "dr.raj@genesishairskin.com";

function displayNameFromEmail(email) {
  if (email.toLowerCase().startsWith("dr.raj")) return "Dr. Raj Mishra";
  return email
    .split("@")[0]
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ") || "Genesis Team Member";
}

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const openDemoAccess = () => {
    onLogin(
      {
        name: "Dr. Raj Mishra",
        email: DEMO_EMAIL,
        role: "Clinical Administrator",
      },
      false,
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanEmail = email.trim();

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setError("Enter a valid work email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setError("");
    setSubmitting(true);
    window.setTimeout(() => {
      onLogin(
        {
          name: displayNameFromEmail(cleanEmail),
          email: cleanEmail,
          role: "Clinical Administrator",
        },
        remember,
      );
    }, 450);
  };

  return (
    <main className="login-shell">
      <section className="login-story" aria-label="About Genesis clinical workspace">
        <div className="login-story__glow login-story__glow--one" />
        <div className="login-story__glow login-story__glow--two" />

        <div className="relative z-10 flex h-full flex-col">
          <div className="login-brand">
            <div className="login-brand__mark">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="login-brand__name">Genesis</p>
              <p className="login-brand__caption">Hair &amp; Skin · Clinical Suite</p>
            </div>
          </div>

          <div className="my-auto max-w-xl py-14 lg:py-20">
            <div className="login-eyebrow">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Thoughtful care, beautifully organised
            </div>
            <h1 className="login-display">
              Every patient story,
              <span> held with care.</span>
            </h1>
            <p className="login-story__copy">
              A calm clinical workspace for appointments, treatment journeys,
              follow-ups, billing, and continuous team learning.
            </p>

            <div className="login-proof-grid">
              <div className="login-proof">
                <strong>2</strong>
                <span>Specialist clinics</span>
              </div>
              <div className="login-proof">
                <strong>4</strong>
                <span>Clinical specialists</span>
              </div>
              <div className="login-proof">
                <strong>One</strong>
                <span>Connected workspace</span>
              </div>
            </div>
          </div>

          <div className="login-trust-line">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Designed for privacy-conscious clinical teams
          </div>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="login-card__logo">
            <img src={Logo} alt="Genesis Hair & Skin" />
          </div>

          <div className="mb-8">
            <p className="section-kicker">Clinical workspace</p>
            <h2 className="login-title">Welcome back</h2>
            <p className="mt-2 text-sm leading-6 text-[#66716d]">
              Sign in to continue to today&apos;s clinic.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <label className="premium-field">
              <span>Work email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@genesishairskin.com"
                autoComplete="email"
                autoFocus
              />
            </label>

            <label className="premium-field">
              <span>Password</span>
              <div className="password-field">
                <LockKeyhole className="password-field__lead" aria-hidden="true" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between gap-4 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-[#59645f]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="rounded border-[#cbc5ba] text-[#123f37] focus:ring-[#123f37]"
                />
                Keep me signed in
              </label>
              <button type="button" onClick={() => setError("Password recovery is available after AWS Cognito is connected.")} className="font-semibold text-[#123f37] hover:underline">
                Forgot password?
              </button>
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" disabled={submitting} className="login-submit">
              <span>{submitting ? "Opening workspace…" : "Sign in to Genesis"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="demo-access">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7136]" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-[#27312e]">Preview workspace</p>
                <p className="mt-1 text-xs leading-5 text-[#68736f]">
                  This frontend demo accepts any valid email and a password of 6 or more characters.
                </p>
                <button type="button" onClick={openDemoAccess} className="mt-2 text-xs font-bold text-[#123f37] hover:underline">
                  Open demo workspace
                </button>
              </div>
            </div>
          </div>

          <p className="login-legal">
            Demo access only. Connect AWS Cognito before using real patient information.
          </p>
        </div>
      </section>
    </main>
  );
}
