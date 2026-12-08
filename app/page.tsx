"use client";
/* JFG CLINIC VENELLES LASER — 1re séance aisselles 19 € + jusqu'à -40 % */

import { FormEvent, useEffect, useMemo, useState } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const LEAD_WEBHOOK_URL = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const CENTER_NAME = "JFG Clinic";
const CITY_NAME = "Venelles";
const OFFER_LABEL =
  "1re séance laser aisselles à 19 € + jusqu'à -40 % sur les forfaits + bilan et séance test offerts";

const tickerItems = [
  "1re séance laser aisselles à 19 €",
  "Seulement 10 places en décembre",
  "Jusqu'à -40 % sur nos forfaits laser",
  "Bilan et séance test offerts",
];

const zones = [
  "Aisselles",
  "Maillot",
  "Jambes complètes",
  "Demi-jambes",
  "Bras",
  "Visage",
  "Dos / torse",
  "Plusieurs zones",
];

const faq = [
  {
    question: "La 1re séance aisselles à 19 €, c’est vrai ?",
    answer:
      "Oui. La première séance laser aisselles est à 19 €. Offre limitée à 10 places en décembre, à JFG Clinic Venelles.",
  },
  {
    question: "Le -40 % concerne quoi ?",
    answer:
      "En plus de la séance aisselles à 19 €, jusqu’à -40 % sur nos forfaits laser. Le tarif exact dépend des zones et est confirmé pendant le bilan.",
  },
  {
    question: "Le bilan et la séance test sont-ils vraiment offerts ?",
    answer:
      "Oui. Bilan et séance test offerts. Vous voyez si le protocole vous convient avant de vous lancer.",
  },
  {
    question: "Le bilan comprend quoi ?",
    answer:
      "Un diagnostic personnalisé, une séance test de la technologie laser et un plan adapté à votre objectif.",
  },
  {
    question: "Combien de séances faut-il prévoir ?",
    answer:
      "Cela dépend de la zone, du type de peau et du poil. Le bilan sert justement à estimer le protocole adapté.",
  },
  {
    question: "L’offre est-elle limitée ?",
    answer:
      "Oui. Seulement 10 places en décembre pour la 1re séance aisselles à 19 €. Jusqu’à -40 % sur les forfaits, avec bilan et séance test offerts.",
  },
];

const beforeAfter = [
  {
    area: "Irritations",
    result: "Peau plus nette après protocole",
    src: "/before-after-irritations.jpg",
  },
  {
    area: "Aisselles",
    result: "Moins de poils visibles au quotidien",
    src: "/before-after-aisselles.jpg",
  },
  {
    area: "Dos",
    result: "Réduction visible sur grande zone",
    src: "/before-after-dos.jpg",
  },
  {
    area: "Aisselles",
    result: "Zone plus propre et plus homogène",
    src: "/before-after-epaules.jpg",
  },
  {
    area: "Jambe",
    result: "Routine rasage fortement réduite",
    src: "/before-after-jambe.jpg",
  },
];

const reviewFrames = [
  { name: "Stéphanie Rodier", src: "/jfg-review-1.jpg" },
  { name: "Pierre Farge", src: "/jfg-review-2.jpg" },
  { name: "Joëlle Jouandane", src: "/jfg-review-3.jpg" },
  { name: "Céline Clément", src: "/jfg-review-4.jpg" },
];

function track(eventName: string, params?: Record<string, unknown>) {
  window.fbq?.("track", eventName, params);
}

function postJson(url: string, body: unknown) {
  void fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {});
}

function getTrackingParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    utm_content: params.get("utm_content") ?? "",
    utm_term: params.get("utm_term") ?? "",
    fbclid: params.get("fbclid") ?? "",
    meta_campaign_id: params.get("campaign_id") ?? "",
    meta_adset_id: params.get("adset_id") ?? "",
    meta_ad_id: params.get("ad_id") ?? "",
  };
}

export default function Home() {
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [step, setStep] = useState<"intro" | "form" | "thanks">("intro");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageOptIn, setMessageOptIn] = useState("oui");
  const trackingParams = useMemo(getTrackingParams, []);

  useEffect(() => {
    if (!META_PIXEL_ID || typeof window === "undefined" || window.fbq) return;

    const fbq = function (...args: unknown[]) {
      (
        fbq as unknown as {
          callMethod?: (...items: unknown[]) => void;
          queue: unknown[];
        }
      ).callMethod
        ? (
            fbq as unknown as { callMethod: (...items: unknown[]) => void }
          ).callMethod(...args)
        : (fbq as unknown as { queue: unknown[] }).queue.push(args);
    } as Window["fbq"] & { queue: unknown[]; loaded: boolean; version: string };

    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    window.fbq("init", META_PIXEL_ID);
    track("PageView");
    track("ViewContent", {
      center: CITY_NAME,
      content_name: "Tunnel épilation laser JFG Clinic",
    });
  }, []);

  function toggleZone(zone: string) {
    setSelectedZones((current) =>
      current.includes(zone)
        ? current.filter((item) => item !== zone)
        : [...current, zone],
    );
  }

  function openForm() {
    if (selectedZones.length === 0) return;
    track("CustomizeProduct", { center: CITY_NAME, zones: selectedZones });
    setStep("form");
  }

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      full_name: String(data.get("full_name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      message_opt_in: messageOptIn,
      zones: selectedZones,
      center: CITY_NAME,
      center_display_name: `${CENTER_NAME} ${CITY_NAME}`,
      offer: OFFER_LABEL,
      page: `Épilation laser ${CENTER_NAME} ${CITY_NAME}`,
      source: "jfg-clinic-venelles",
      submitted_at: new Date().toISOString(),
      page_url: typeof window !== "undefined" ? window.location.href : "",
      ...trackingParams,
    };

    setIsSubmitting(true);
    try {
      const nameParts = payload.full_name.trim().split(/\s+/).filter(Boolean);
      const prenom = nameParts[0] ?? "";
      const nom = nameParts.slice(1).join(" ");
      if (LEAD_WEBHOOK_URL) {
        postJson(LEAD_WEBHOOK_URL, payload);
      }
      postJson(
        "https://www.bookeai.fr/api/leads?center=jfg-clinic-venelles&source=landing",
        {
          first_name: prenom,
          last_name: nom,
          email: payload.email,
          phone: payload.phone,
          offre: "Aisselles 19€ + jusqu'à -40%",
          axe: "Laser",
          commentaire: `1re séance laser aisselles à 19 € (10 places décembre) + jusqu'à -40 % sur les forfaits — zones : ${selectedZones.join(", ") || "non précisé"} | Contact message : ${messageOptIn}`,
        },
      );

      track("Lead", {
        content_name: "Aisselles 19€ + jusqu'à -40%",
        center: CITY_NAME,
        zones: selectedZones.join(", "),
      });
      setStep("thanks");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="ticker" aria-label="Offre aisselles 19 euros">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>
    <main className="site-shell">
      <header className="site-header" aria-label="JFG Clinic">
        <img alt="JFG Clinic" className="brand-logo" src="/jfg-logo-2026.jpg" />
      </header>

      <section className="hero-section" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">🔥 1ʳᵉ séance laser aisselles</p>
          <h1 id="page-title">1ʳᵉ séance laser aisselles à seulement 19 €</h1>
          <p className="hero-subtitle">
            🚨 Seulement 10 places disponibles en décembre !
          </p>
          <p className="hero-city">Venelles</p>
          <div className="trust-row" aria-label="Éléments de confiance">
            <span>Aisselles 19 €</span>
            <span>10 places en décembre</span>
            <span>Jusqu&apos;à -40 %</span>
            <span>Bilan offert</span>
          </div>
        </div>

        <div
          className="before-after-carousel"
          aria-label="Avant après épilation laser"
        >
          <div className="before-after-track">
            {[...beforeAfter, ...beforeAfter].map((item, index) => (
              <article
                className="before-after-card"
                key={`${item.area}-${index}`}
              >
                <div className="photo-pair">
                  <img
                    alt={`Avant après épilation laser - ${item.area}`}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                    height={465}
                    loading={index === 0 ? "eager" : "lazy"}
                    src={item.src}
                    width={720}
                  />
                  <span className="before-badge">Avant</span>
                  <span className="after-badge">Après</span>
                </div>
                <strong>{item.area}</strong>
                <p>{item.result}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bonus-offer" aria-label="Jusqu'à -40 % sur les forfaits">
        <p>Aussi disponible</p>
        <strong>Jusqu&apos;à -40 % sur nos forfaits laser</strong>
        <span>Bilan et séance test offerts</span>
      </section>

      {step === "intro" && (
        <section className="quiz-panel" aria-labelledby="zone-question">
          <div>
            <p className="offer-ready">1ʳᵉ séance aisselles 19 € · 10 places</p>
            <p className="step-label">
              2 étapes pour réserver votre 1ʳᵉ séance aisselles à 19 €
            </p>
            <h2 id="zone-question">Quelle(s) zone(s) souhaitez-vous traiter ?</h2>
            <p className="helper-text">
              Vous pouvez cocher plusieurs zones si vous souhaitez une offre
              groupée.
            </p>
          </div>

          <div className="zone-grid">
            {zones.map((zone) => {
              const isSelected = selectedZones.includes(zone);
              return (
                <button
                  aria-pressed={isSelected}
                  className={`zone-option ${isSelected ? "selected" : ""}`}
                  key={zone}
                  onClick={() => toggleZone(zone)}
                  type="button"
                >
                  <span className="checkmark" aria-hidden="true">
                    {isSelected ? "✓" : ""}
                  </span>
                  {zone}
                </button>
              );
            })}
          </div>

          <button
            className="primary-action"
            disabled={selectedZones.length === 0}
            onClick={openForm}
            type="button"
          >
            Je réserve à 19 €
          </button>
        </section>
      )}

      {step === "form" && (
        <section className="form-panel" aria-labelledby="form-title">
          <button
            className="back-button"
            onClick={() => setStep("intro")}
            type="button"
          >
            Retour
          </button>
          <p className="offer-ready">Dernière étape · 10 places en décembre</p>
          <p className="step-label">
            On vous rappelle pour bloquer votre séance aisselles à 19 €
          </p>
          <h2 id="form-title">
            Vos coordonnées pour la 1ʳᵉ séance aisselles à 19 € — et jusqu&apos;à
            -40 % sur nos forfaits laser.
          </h2>

          <form className="lead-form" onSubmit={submitLead}>
            <label>
              Prénom et nom
              <input name="full_name" placeholder="Votre nom complet" required />
            </label>
            <label>
              Téléphone
              <input
                inputMode="tel"
                name="phone"
                placeholder="06 00 00 00 00"
                required
                type="tel"
              />
            </label>
            <label>
              Email (optionnel)
              <input
                inputMode="email"
                name="email"
                placeholder="vous@email.com"
                type="email"
              />
            </label>

            <fieldset className="message-consent">
              <legend>
                Pouvons-nous vous contacter par message pour valider votre
                offre ?
              </legend>
              <label>
                <input
                  checked={messageOptIn === "oui"}
                  name="message_opt_in"
                  onChange={() => setMessageOptIn("oui")}
                  type="radio"
                  value="oui"
                />
                Oui
              </label>
              <label>
                <input
                  checked={messageOptIn === "non"}
                  name="message_opt_in"
                  onChange={() => setMessageOptIn("non")}
                  type="radio"
                  value="non"
                />
                Non
              </label>
            </fieldset>

            <button
              className="primary-action"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Envoi en cours..." : "Je réserve à 19 €"}
            </button>
          </form>
        </section>
      )}

      {step === "thanks" && (
        <section className="thanks-panel" aria-labelledby="thanks-title">
          <div className="thanks-check" aria-hidden="true">
            ✓
          </div>
          <p className="step-label">Demande reçue</p>
          <h2 id="thanks-title">Toute notre équipe vous remercie !</h2>
          <div className="thanks-urgency" role="status">
            <strong>Seulement 10 places en décembre</strong>
            <p>
              1ʳᵉ séance laser aisselles à 19 €. Jusqu&apos;à -40 % sur nos
              forfaits laser, avec bilan et séance test offerts.
            </p>
          </div>
          <a
            className="booking-action"
            href="https://calendar.app.google/DhkUSRymxS7qUF5Y6"
            rel="noopener noreferrer"
            target="_blank"
          >
            Je réserve mon créneau
          </a>
          <p className="thanks-booking-note">
            Réservation simple et rapide via Google Agenda
          </p>
          <p>
            Nous avons bien reçu votre demande : 1ʳᵉ séance aisselles à 19 €,
            jusqu&apos;à -40 % sur nos forfaits laser, bilan et séance test
            offerts à JFG Clinic Venelles. Notre équipe prendra contact avec vous
            très rapidement.
          </p>
        </section>
      )}

      <section className="proof-section" aria-labelledby="proof-title">
        <h2 id="proof-title">Ce que nos clients disent de nous</h2>
        <div className="review-grid">
          {reviewFrames.map((review) => (
            <figure className="review-frame" key={review.name}>
              <img
                alt={`Avis Google de ${review.name}`}
                decoding="async"
                height={270}
                loading="lazy"
                src={review.src}
                width={760}
              />
              <figcaption>Avis Google vérifié</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="faq-section" aria-labelledby="faq-title">
        <h2 id="faq-title">Questions fréquentes</h2>
        <div className="faq-list">
          {faq.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
    </>
  );
}
