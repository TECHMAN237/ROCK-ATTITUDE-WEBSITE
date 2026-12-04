"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { CheckCircle2, ChevronDown, Loader2, TriangleAlert } from "lucide-react";
import { services } from "@/content/services";
import { whatsappLink } from "@/content/site";
import { LIMITS, summarize, validateContact, type ContactPayload, type FieldErrors } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success" }
  /** « whatsapp » : l'envoi par e-mail n'est pas en service, la demande part par WhatsApp. */
  | { kind: "fallback"; reason: "whatsapp" | "send_failed" | "network" | "rate_limited" };

const OTHER = "Autre projet";

const fieldBase =
  "mt-2 block w-full rounded-md border bg-white px-4 py-3.5 text-base text-ink transition-[border-color,box-shadow] placeholder:text-stone/60 focus:border-rock focus:shadow-[0_0_0_3px_rgba(0,128,79,.15)] focus:outline-none";

export function ContactForm() {
  const params = useSearchParams();
  const preset = services.find((s) => s.slug === params.get("prestation"))?.name ?? "";
  const formRef = useRef<HTMLFormElement>(null);
  const [openedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [summary, setSummary] = useState("");

  function read(form: HTMLFormElement): ContactPayload {
    const fd = new FormData(form);
    const s = (k: string) => String(fd.get(k) ?? "").trim();
    return {
      nom: s("nom"),
      telephone: s("telephone"),
      email: s("email"),
      ville: s("ville"),
      prestation: s("prestation"),
      message: s("message"),
      consentement: fd.get("consentement") === "on",
      site_web: s("site_web"),
      ouvert_a: openedAt,
    };
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const payload = read(e.currentTarget);
    const found = validateContact(payload);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setSummary(summarize(payload));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; errors?: FieldErrors };
      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        formRef.current?.reset();
        return;
      }
      if (data.code === "invalid" && data.errors) {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        return;
      }
      const reason = data.code === "not_configured" ? "whatsapp" : data.code === "rate_limited" ? "rate_limited" : "send_failed";
      setStatus({ kind: "fallback", reason });
    } catch {
      setStatus({ kind: "fallback", reason: "network" });
    }
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <p id={`err-${k}`} className="mt-2 flex items-center gap-1.5 text-sm text-[#b4452a]">
        <TriangleAlert aria-hidden className="size-4 shrink-0" /> {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof FieldErrors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `err-${k}` : undefined,
  });
  const ring = (k: keyof FieldErrors) => (errors[k] ? "border-[#b4452a]" : "border-line");

  return (
    <div>
      <AnimatePresence mode="wait">
        {status.kind === "success" ? (
          <m.div
            key="ok"
            role="status"
            className="rounded-lg border border-rock/30 bg-mist p-8 sm:p-10"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CheckCircle2 aria-hidden className="size-10 text-rock" />
            <h2 className="mt-5 text-2xl font-semibold">Merci, votre demande est envoyée.</h2>
            <p className="mt-3 text-stone">
              Elle a été transmise par e-mail à l'équipe Rock Atitude. Pour une réponse plus rapide, vous pouvez aussi nous écrire sur WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={whatsappLink(summary)} external variant="whatsapp" whatsapp>
                Écrire sur WhatsApp
              </Button>
              <Button variant="outline" onClick={() => setStatus({ kind: "idle" })}>
                Nouvelle demande
              </Button>
            </div>
          </m.div>
        ) : (
          <m.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            className="grid gap-6 sm:grid-cols-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            aria-describedby="form-aide"
          >
            <p id="form-aide" className="text-sm text-stone sm:col-span-2">
              Les champs marqués d'un astérisque (*) sont obligatoires.
            </p>
            <div>
              <label htmlFor="nom" className="font-display text-sm font-semibold">
                Nom complet *
              </label>
              <input id="nom" name="nom" autoComplete="name" required maxLength={LIMITS.nom} className={cn(fieldBase, ring("nom"))} {...aria("nom")} />
              {err("nom")}
            </div>
            <div>
              <label htmlFor="telephone" className="font-display text-sm font-semibold">
                Téléphone ou WhatsApp *
              </label>
              <input
                id="telephone"
                name="telephone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={LIMITS.telephone}
                className={cn(fieldBase, ring("telephone"))}
                {...aria("telephone")}
              />
              {err("telephone")}
            </div>
            <div>
              <label htmlFor="email" className="font-display text-sm font-semibold">
                E-mail
              </label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={LIMITS.email} className={cn(fieldBase, ring("email"))} {...aria("email")} />
              {err("email")}
            </div>
            <div>
              <label htmlFor="ville" className="font-display text-sm font-semibold">
                Ville du projet
              </label>
              <input id="ville" name="ville" autoComplete="address-level2" maxLength={LIMITS.ville} placeholder="Yaoundé, Douala…" className={cn(fieldBase, "border-line")} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="prestation" className="font-display text-sm font-semibold">
                Votre projet concerne
              </label>
              <div className="relative">
                <select id="prestation" name="prestation" defaultValue={preset} className={cn(fieldBase, "appearance-none border-line pr-12")}>
                  <option value="">Sélectionnez une prestation</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value={OTHER}>{OTHER}</option>
                </select>
                <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 mt-1 size-5 -translate-y-1/2 text-stone" />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="font-display text-sm font-semibold">
                Votre projet *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                maxLength={LIMITS.message}
                placeholder="Décrivez votre projet : type d'aménagement, lieu, dimensions approximatives, délai souhaité…"
                className={cn(fieldBase, "resize-y", ring("message"))}
                {...aria("message")}
              />
              {err("message")}
            </div>

            {/* Champ piège invisible pour les robots */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="site_web">Ne pas remplir</label>
              <input id="site_web" name="site_web" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="consentement" className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-stone">
                <input
                  id="consentement"
                  name="consentement"
                  type="checkbox"
                  required
                  className="mt-1 size-5 shrink-0 accent-rock"
                  {...aria("consentement")}
                />
                <span>
                  J'accepte que Rock Atitude utilise ces informations pour me recontacter au sujet de ma demande. *
                </span>
              </label>
              {err("consentement")}
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <Button type="submit" disabled={status.kind === "sending"} arrow={status.kind !== "sending"}>
                {status.kind === "sending" ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 aria-hidden className="size-4 animate-spin" /> Envoi en cours…
                  </span>
                ) : (
                  "Envoyer ma demande"
                )}
              </Button>
              <span className="text-sm text-stone">Ou directement au 658 20 13 67.</span>
            </div>

            <AnimatePresence>
              {status.kind === "fallback" && (
                <m.div
                  // Transmission par WhatsApp : étape normale du parcours, ou repli si l'envoi par e-mail échoue.
                  role={status.reason === "whatsapp" ? "status" : "alert"}
                  className={cn(
                    "rounded-lg p-6 sm:col-span-2 sm:p-8",
                    status.reason === "whatsapp" ? "on-dark bg-forest text-white" : "border border-sand/50 bg-sand-100",
                  )}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p className={cn("font-display text-xl font-semibold", status.reason !== "whatsapp" && "text-ink")}>
                    {status.reason === "whatsapp"
                      ? "Plus qu'une étape."
                      : status.reason === "rate_limited"
                        ? "Plusieurs demandes ont déjà été envoyées depuis votre connexion."
                        : "L'envoi n'a pas abouti."}
                  </p>
                  <p className={cn("mt-2", status.reason === "whatsapp" ? "text-white/85" : "text-stone")}>
                    Votre demande est déjà rédigée : envoyez-la à notre équipe sur WhatsApp, en un clic.
                  </p>
                  <div className="mt-6">
                    <Button
                      href={whatsappLink(`Bonjour Rock Atitude,\n\n${summary}`)}
                      external
                      variant={status.reason === "whatsapp" ? "light" : "whatsapp"}
                      whatsapp
                    >
                      Envoyer sur WhatsApp
                    </Button>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
