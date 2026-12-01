"use server";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"name" | "email" | "phone", string>>;
  values?: { name: string; email: string; phone: string };
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (!/^[+\d][\d\s-]{6,}$/.test(phone)) errors.phone = "Please enter a valid contact number.";
  if (Object.keys(errors).length) return { ok: false, message: "", errors, values: { name, email, phone } };

  // TODO: deliver the enquiry (email service, CRM or database). For now it is only logged on the server.
  console.log("New enquiry", { name, email, phone });

  return { ok: true, message: "Thank you! Our team will get in touch with you shortly." };
}
