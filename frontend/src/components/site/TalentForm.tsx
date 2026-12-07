import { useState, type FormEvent, type ReactNode } from "react";
import { sectors } from "@/lib/sectors";

const inputClass =
  "h-12 rounded-xl border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-foreground";
const areaClass =
  "rounded-xl border border-input bg-background p-3 text-sm outline-none transition-colors focus:border-foreground";
const labelClass = "flex flex-col gap-2 text-sm";

const employmentTypes = ["Permanent", "Contract", "Interim", "Temporary", "Flexible / open"];
const availability = ["Immediate", "2 weeks", "1 month", "2–3 months", "Confidential / not yet looking"];
const relocation = ["Yes — internationally", "Yes — within the GCC", "Yes — within current country", "No", "Open to discussion"];

export function TalentForm() {
  const [sent, setSent] = useState(false);
  const [cvName, setCvName] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lines: string[] = ["TALENT REGISTRATION", ""];
    for (const [key, value] of data.entries()) {
      if (value instanceof File) {
        lines.push(`${key}: ${value.name || "(no file attached — please attach CV to this email)"}`);
      } else {
        lines.push(`${key}: ${String(value)}`);
      }
    }
    if (cvName) {
      lines.push("");
      lines.push(`Please attach the CV file named "${cvName}" to this email before sending.`);
    }
    const name = String(data.get("Full name") || "Candidate");
    const subject = encodeURIComponent(`Talent registration — ${name}`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `mailto:info@h-hunters.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="border border-foreground bg-card px-8 py-16 text-center rounded-[1.25rem]">
        <p className="eyebrow-gold">Received</p>
        <h2 className="mt-4 font-display text-3xl">Your profile is ready to send.</h2>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          Your email client should open with the registration drafted to info@h-hunters.com.
          If a CV was selected, attach that file before you send.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-card">
      <Fieldset n="01" title="Personal information" intro="How we reach you. Used only for this registration.">
        <label className={labelClass}>
          <span className="text-muted-foreground">Full name</span>
          <input name="Full name" required className={inputClass} autoComplete="name" />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Email</span>
          <input name="Email" type="email" required className={inputClass} autoComplete="email" />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Phone</span>
          <input name="Phone" type="tel" required className={inputClass} autoComplete="tel" />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Location</span>
          <input name="Location" required placeholder="City, country" className={inputClass} autoComplete="address-level2" />
        </label>
      </Fieldset>

      <Fieldset n="02" title="Professional profile" intro="Where you sit today — title, sector and the work you actually do.">
        <label className={labelClass}>
          <span className="text-muted-foreground">Current position</span>
          <input name="Current position" required className={inputClass} />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Current employer</span>
          <input name="Current employer" className={inputClass} />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Industry / sector</span>
          <select name="Industry / sector" required className={inputClass}>
            <option value="">Select a sector</option>
            {sectors.map((s) => (
              <option key={s.slug} value={s.label}>
                {s.label}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Years of experience</span>
          <input name="Years of experience" required placeholder="e.g. 12" className={inputClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          <span className="text-muted-foreground">Areas of expertise</span>
          <input
            name="Areas of expertise"
            required
            placeholder="e.g. hotel operations, asset management, clinical leadership"
            className={inputClass}
          />
        </label>
      </Fieldset>

      <Fieldset n="03" title="Career preferences" intro="What you would actually take next — not a wish list.">
        <label className={labelClass}>
          <span className="text-muted-foreground">Desired position</span>
          <input name="Desired position" required className={inputClass} />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Preferred sector</span>
          <select name="Preferred sector" required className={inputClass}>
            <option value="">Select a sector</option>
            {sectors.map((s) => (
              <option key={s.slug} value={s.label}>
                {s.label}
              </option>
            ))}
            <option value="Open">Open / several sectors</option>
          </select>
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Preferred location</span>
          <input name="Preferred location" required placeholder="e.g. Dubai, GCC, London" className={inputClass} />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Employment type</span>
          <select name="Employment type" required className={inputClass}>
            <option value="">Select type</option>
            {employmentTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          <span className="text-muted-foreground">Salary expectations</span>
          <input
            name="Salary expectations"
            placeholder="Currency and range — or 'confidential'"
            className={inputClass}
          />
        </label>
      </Fieldset>

      <Fieldset n="04" title="Experience & qualifications" intro="Evidence we can actually use. A CV is required.">
        <label className={labelClass}>
          <span className="text-muted-foreground">CV upload</span>
          <input
            name="CV"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className="border border-input bg-background px-3 py-3 text-sm file:mr-4 file:border-0 file:bg-burgundy file:px-3 file:py-1.5 file:text-xs file:font-medium file:uppercase file:tracking-wider file:text-burgundy-foreground"
            onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")}
          />
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">LinkedIn profile</span>
          <input name="LinkedIn" type="url" placeholder="https://" className={inputClass} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          <span className="text-muted-foreground">Key qualifications</span>
          <input
            name="Key qualifications"
            placeholder="Degrees, licences, professional memberships"
            className={inputClass}
          />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          <span className="text-muted-foreground">Professional summary</span>
          <textarea
            name="Professional summary"
            required
            rows={5}
            placeholder="A short account of the work you do and the mandates you would consider."
            className={areaClass}
          />
        </label>
      </Fieldset>

      <Fieldset n="05" title="Additional information" intro="Timing, mobility and anything a consultant should know before they call.">
        <label className={labelClass}>
          <span className="text-muted-foreground">Availability</span>
          <select name="Availability" required className={inputClass}>
            <option value="">Select</option>
            {availability.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className={labelClass}>
          <span className="text-muted-foreground">Relocation preference</span>
          <select name="Relocation preference" required className={inputClass}>
            <option value="">Select</option>
            {relocation.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          <span className="text-muted-foreground">Additional comments</span>
          <textarea name="Additional comments" rows={4} className={areaClass} />
        </label>
      </Fieldset>

      <div className="flex flex-col gap-6 border-t border-border px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Profiles are read by a consultant, not a parser. Your name is not released to a client
          without your consent.
        </p>
        <button
          type="submit"
          className="shrink-0 bg-burgundy px-8 py-4 text-sm font-medium tracking-wide text-burgundy-foreground transition-colors hover:bg-burgundy-light rounded-full"
        >
          Submit / Register your profile
        </button>
      </div>
    </form>
  );
}

function Fieldset({
  n,
  title,
  intro,
  children,
}: {
  n: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="border-b border-border px-6 py-10 sm:px-10">
      <legend className="float-left w-full pb-8">
        <span className="font-label text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-burgundy">
          {n}
        </span>
        <span className="mt-3 block font-display text-2xl sm:text-3xl">{title}</span>
        <span className="mt-3 block max-w-xl text-sm text-muted-foreground">{intro}</span>
      </legend>
      <div className="clear-both grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
