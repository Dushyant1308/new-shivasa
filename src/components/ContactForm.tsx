"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/contact/actions";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Contact Number", type: "tel", autoComplete: "tel" },
] as const;

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { ok: false, message: "" });

  return (
    <div id="enquiry" className="scroll-mt-28 rounded-lg bg-white px-8 py-12 shadow-[0_4px_14px_rgba(0,0,0,0.14)] sm:px-11">
      <h2 className="text-center text-2xl font-bold text-brand">Get In Touch with Us</h2>
      {state.ok ? (
        <p role="status" className="mt-8 text-center text-lg">
          {state.message}
        </p>
      ) : (
        <form key={JSON.stringify(state.values)} action={action} className="mt-8 space-y-5" noValidate>
          {fields.map((f) => {
            const err = state.errors?.[f.name];
            return (
              <div key={f.name}>
                <label htmlFor={f.name} className="sr-only">
                  {f.label}
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  placeholder={f.label}
                  defaultValue={state.values?.[f.name]}
                  aria-invalid={!!err}
                  aria-describedby={err ? `${f.name}-error` : undefined}
                  className="w-full border border-neutral-700 px-4 py-3 text-lg outline-none placeholder:text-neutral-500 focus:border-brand focus:ring-2 focus:ring-brand/30"
                />
                {err && (
                  <p id={`${f.name}-error`} className="mt-1 text-sm text-red-700">
                    {err}
                  </p>
                )}
              </div>
            );
          })}
          <div className="pt-3 text-center">
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-brand px-6 py-2 text-xl text-white transition hover:bg-brand-dark disabled:opacity-60"
            >
              {pending ? "Sending…" : "Submit"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
