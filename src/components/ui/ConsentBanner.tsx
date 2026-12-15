import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "lanetto-consent";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function getSavedChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // localStorage bloqueado pelo navegador
  }
}

function applyChoice(choice: Choice) {
  saveChoice(choice);
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
  window.dataLayer?.push({ event: "consent_update", consent_choice: choice });
}

const subscribe = () => () => {};
const needsChoice = () =>
  !["granted", "denied"].includes(getSavedChoice() ?? "");

export default function ConsentBanner() {
  const pending = useSyncExternalStore(subscribe, needsChoice, () => false);
  const [reopened, setReopened] = useState(false);
  const [chosen, setChosen] = useState(false);
  const open = reopened || (pending && !chosen);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener("lanetto:abrir-cookies", reopen);
    return () => window.removeEventListener("lanetto:abrir-cookies", reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: Choice) => {
    applyChoice(choice);
    setChosen(true);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[720px] rounded-2xl border border-white/10 bg-[#0b0710]/95 p-4 text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur sm:inset-x-6 sm:bottom-6 sm:p-5"
    >
      <p className="text-[13px] leading-relaxed text-white/85">
        Usamos cookies para medir as visitas e melhorar os nossos anúncios. Você
        escolhe se aceita. Saiba mais na nossa{" "}
        <a
          href="/privacidade.html"
          className="font-semibold text-purple-300 underline underline-offset-2 hover:text-white"
        >
          política de privacidade
        </a>
        .
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border border-white/25 px-5 py-2 text-[13px] font-semibold text-white/90 transition hover:bg-white/10"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-gradient-to-br from-[#6b21b8] to-[#3b0a75] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(94,29,166,0.45)] transition hover:-translate-y-0.5"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
