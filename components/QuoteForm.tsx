"use client";
import { services, whatsapp } from "@/lib/site";

// No server needed: the form opens WhatsApp with the message already written.
export default function QuoteForm() {
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (key: string) => String(f.get(key) ?? "").trim();
    const lines = ["Hello Ayansh GreenCare, I would like a quote.", `Name: ${get("name")}`, `Location: ${get("location")}`, `Service: ${get("service")}`];
    if (get("details")) lines.push(`Details: ${get("details")}`);
    window.location.href = whatsapp(lines.join("\n"));
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Village, town or city<input name="location" required autoComplete="address-level2" /></label>
      <label>Service
        <select name="service">
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label>About your garden (optional)<textarea name="details" rows={4} placeholder="Size, current condition, what you would like done" /></label>
      <button className="btn btn-green" type="submit">Continue on WhatsApp</button>
      <p className="hint">This opens WhatsApp with your details filled in. Press send there, and add photos if you have them.</p>
    </form>
  );
}
