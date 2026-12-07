import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { LeadForm } from "./LeadForm";

/** Slide-over enquiry panel. Open from anywhere: window.dispatchEvent(new Event("hh:open-contact")). */
export function QuickContact() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = () => setOpen(true);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("hh:open-contact", show);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("hh:open-contact", show);
      window.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[190] bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Quick enquiry"
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 h-full w-full max-w-lg overflow-y-auto bg-background p-5 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Enquiry</p>
                <h2 className="mt-2 text-3xl">How can we help?</h2>
                <p className="mt-2 text-sm text-muted-foreground">A named consultant replies within one business day.</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="rounded-full border border-border p-2.5">
                <X className="h-4 w-4" />
              </button>
            </div>
            <LeadForm
              subject="H-Hunters quick enquiry"
              submitLabel="Send enquiry"
              successMessage="Your enquiry is on its way to the right desk."
              fields={[
                { name: "name", label: "Full name", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "phone", label: "Phone", type: "tel" },
                { name: "company", label: "Company" },
                { name: "interest", label: "I am interested in", options: ["Recruitment", "Executive search", "HR solutions", "Consultancy", "Real estate talent", "Domestic staffing", "Looking for a role"] },
              ]}
            />
          </aside>
        </div>
      )}
    </>
  );
}
