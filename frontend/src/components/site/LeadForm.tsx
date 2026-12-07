import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function LeadForm({
  fields,
  submitLabel,
  successMessage,
  withMessage = true,
  subject = "H-Hunters website enquiry",
  bare = false,
}: {
  fields: Field[];
  submitLabel: string;
  successMessage: string;
  withMessage?: boolean;
  subject?: string;
  bare?: boolean;
}) {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") ?? "")) return; // honeypot
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = data.get(f.name);
      const val = v instanceof File ? v.name : String(v ?? "").trim();
      if (f.required && !val) next[f.name] = "This field is required.";
      else if (f.type === "email" && val && !EMAIL.test(val)) next[f.name] = "Enter a valid email address.";
    }
    if (!data.get("consent")) next["consent"] = "Please confirm consent to continue.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    const lines: string[] = [];
    for (const [key, value] of data.entries()) {
      if (key === "website" || key === "consent") continue;
      if (value instanceof File) lines.push(`${key}: ${value.name || "(attach file in your email client)"}`);
      else if (String(value).trim()) lines.push(`${key}: ${String(value)}`);
    }
    window.location.href = `mailto:info@h-hunters.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-3xl border border-border bg-card p-8 text-center shadow-sm">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-burgundy-foreground">
          <Check className="h-6 w-6" />
        </span>
        <p className="mt-4 text-xl font-semibold">Thank you</p>
        <p className="mt-2 text-muted-foreground">{successMessage}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Your email app should have opened with the details. If not, write to info@h-hunters.com.
        </p>
      </div>
    );
  }

  const err = (n: string) =>
    errors[n] ? (
      <span id={`err-${n}`} role="alert" className="text-sm text-destructive">
        {errors[n]}
      </span>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={bare ? "grid gap-5 sm:grid-cols-2" : "grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-sm sm:grid-cols-2 sm:p-8"}
    >
      {fields.map((f) => {
        const common = {
          id: `f-${f.name}`,
          name: f.name,
          required: f.required,
          "aria-invalid": errors[f.name] ? true : undefined,
          "aria-describedby": errors[f.name] ? `err-${f.name}` : undefined,
        } as const;
        return (
          <div key={f.name} className={`flex flex-col gap-2 text-sm ${f.type === "file" ? "sm:col-span-2" : ""}`}>
            <label htmlFor={common.id} className="font-medium text-foreground/80">
              {f.label}
              {f.required && <span className="text-burgundy-bright"> *</span>}
            </label>
            {f.options ? (
              <select {...common} defaultValue="" className="apple-field">
                <option value="" disabled>
                  Select
                </option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type ?? "text"}
                placeholder={f.placeholder}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : undefined}
                accept={f.type === "file" ? ".pdf,.doc,.docx" : undefined}
                className={
                  f.type === "file"
                    ? "apple-field file:mr-4 file:rounded-full file:border-0 file:bg-foreground file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-background"
                    : "apple-field"
                }
              />
            )}
            {err(f.name)}
          </div>
        );
      })}
      {withMessage && (
        <div className="flex flex-col gap-2 text-sm sm:col-span-2">
          <label htmlFor="f-message" className="font-medium text-foreground/80">
            Message
          </label>
          <textarea id="f-message" name="message" rows={5} className="apple-field" />
        </div>
      )}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-col gap-2 text-sm sm:col-span-2">
        <label className="flex items-start gap-3 text-muted-foreground">
          <input type="checkbox" name="consent" value="yes" className="mt-1 h-4 w-4 accent-[var(--burgundy)]" />
          <span>I agree to H-Hunters contacting me about this enquiry and handling my data confidentially.</span>
        </label>
        {err("consent")}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-full bg-burgundy px-8 py-3.5 text-base font-medium text-burgundy-foreground transition-colors hover:bg-burgundy-light sm:w-auto"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
