import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LeadForm } from "./LeadForm";

const hireFields = [
  { name: "name", label: "Your name", required: true },
  { name: "organisation", label: "Organisation", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telephone", label: "Telephone", type: "tel" },
  { name: "role", label: "Role / vacancy title", required: true },
  { name: "location", label: "Location", required: true },
  {
    name: "hiring_model",
    label: "Hiring model",
    options: ["Retained search", "Permanent", "Contract / interim", "Volume / project", "Not sure yet"],
  },
  { name: "timeline", label: "Start timeline" },
];

const cvFields = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "telephone", label: "Telephone", type: "tel" },
  { name: "current_role", label: "Current or last role", required: true },
  { name: "location", label: "Current location", required: true },
  {
    name: "availability",
    label: "Availability",
    options: ["Immediate", "2 weeks", "1 month", "2–3 months", "Confidential / not yet looking"],
  },
  { name: "cv", label: "Upload your CV (PDF or Word)", type: "file", required: true },
];

const copy = {
  hire: {
    kicker: "Hire talent",
    title: "Open a hiring brief",
    body: "Tell us the role, the location and the start date. A consultant will reply within one business day.",
    submit: "Send hiring brief",
    subject: "Hiring brief — website",
    success: "Received. A consultant will contact you within one business day.",
    fields: hireFields,
    withMessage: true,
  },
  cv: {
    kicker: "Job seekers",
    title: "Upload your CV",
    body: "Your CV stays confidential and is never sent to an employer without your consent.",
    submit: "Submit my CV",
    subject: "CV submission — website",
    success: "Received. A consultant will review your profile and come back to you.",
    fields: cvFields,
    withMessage: false,
  },
} as const;

export function HeaderFormDialog({
  kind,
  children,
}: {
  kind: "hire" | "cv";
  children: ReactNode;
}) {
  const c = copy[kind];
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="max-h-[92vh] max-w-2xl overflow-y-auto rounded-[1.25rem] border-t-4 border-t-burgundy p-6 sm:rounded-[1.25rem] sm:p-9"
        data-testid={`header-form-${kind}`}
      >
        <DialogHeader className="pr-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
            {c.kicker}
          </p>
          <DialogTitle className="font-display text-3xl font-light leading-tight tracking-normal">
            {c.title}
          </DialogTitle>
          <DialogDescription className="text-sm leading-7">{c.body}</DialogDescription>
        </DialogHeader>
        <LeadForm
          bare
          fields={[...c.fields]}
          submitLabel={c.submit}
          successMessage={c.success}
          subject={c.subject}
          withMessage={c.withMessage}
        />
      </DialogContent>
    </Dialog>
  );
}
