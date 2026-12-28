import { useId, useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { Capsule } from "@/components/kit/Capsule";
import { cn } from "@/lib/utils";
import { track } from "@/lib/track";
import {
  joinWaitlist,
  PREFERENCE_OPTIONS,
  type WaitlistPreference,
  type WaitlistSource,
} from "@/lib/waitlist";

const ERRORS = {
  invalid_email: "That email doesn't look right. Mind checking it?",
  invalid_preference: "Pick the option that fits you best.",
  rate_limited: "Too many tries. Give it a few minutes and try again.",
  network: "Couldn't reach us just now. Please try again.",
} as const;

/**
 * iOS auto-tracking waitlist: email + native-vs-web preference.
 * Used by the iPhone CTA dialog and the home-page section.
 */
const WaitlistForm = ({ source, className }: { source: WaitlistSource; className?: string }) => {
  const id = useId();
  const [email, setEmail] = useState("");
  const [preference, setPreference] = useState<WaitlistPreference | null>(null);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [error, setError] = useState<keyof typeof ERRORS | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!preference) {
      setError("invalid_preference");
      return;
    }
    setError(null);
    setStatus("submitting");
    const res = await joinWaitlist({ email, preference, source, website });
    // `in` narrowing: this project's tsconfig isn't strict, so `res.ok` won't discriminate.
    if ("error" in res) {
      setStatus("idle");
      setError(res.error);
    } else {
      setStatus("done");
      track("waitlist_join");
    }
  };

  if (status === "done") {
    return (
      <div className={cn("flex flex-col items-center gap-3 py-4 text-center", className)} role="status">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-positive text-white">
          <Check className="h-5 w-5" />
        </span>
        <p className="t-title text-foreground">You're on the list.</p>
        <p className="t-subhead text-muted-foreground">
          We'll email you when the iPhone app is ready.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={cn("flex flex-col gap-4 text-left", className)} noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-email`} className="t-footnote font-semibold text-muted-foreground">
          Email
        </label>
        <input
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-[50px] rounded-control border-0 bg-muted px-4 text-[17px] text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="t-footnote mb-2 font-semibold text-muted-foreground">
          How would you like AlloCat on iPhone?
        </legend>
        {PREFERENCE_OPTIONS.map((o) => (
          <label
            key={o.value}
            className={cn(
              "pressable flex min-h-[50px] cursor-pointer items-center gap-3 rounded-control px-4 py-2.5 text-[15px] transition-colors",
              preference === o.value
                ? "bg-brand-tint font-semibold text-foreground ring-2 ring-brand"
                : "bg-muted text-soft hover:bg-fill-strong",
            )}
          >
            <input
              type="radio"
              name={`${id}-preference`}
              value={o.value}
              checked={preference === o.value}
              onChange={() => setPreference(o.value)}
              className="h-4 w-4 accent-[hsl(var(--brand))]"
            />
            {o.label}
          </label>
        ))}
      </fieldset>

      {/* Honeypot: hidden from people and screen readers, filled by naive bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {error && (
        <p className="text-[13px] font-semibold text-destructive" role="alert">
          {ERRORS[error]}
        </p>
      )}

      <Capsule type="submit" variant="primary" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Join the waitlist
      </Capsule>
      <p className="text-center text-[12px] text-muted-foreground">One email when it launches. No spam.</p>
    </form>
  );
};

export default WaitlistForm;
