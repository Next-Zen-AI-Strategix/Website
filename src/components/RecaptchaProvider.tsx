"use client";

// reCAPTCHA v2 does not require a global provider.
// This component is kept as a passthrough for compatibility.
export default function RecaptchaProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
