import React, { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
const jurisdictions = [
  {
    name: "Salta",
    slug: "salta",
    platform: "https://www.salta-betponcho.bet.ar/es/",
    login: "https://www.salta-betponcho.bet.ar/es/?profile=open",
  },
  {
    name: "La Rioja",
    slug: "la_rioja",
    platform: "https://www.betponcho-larioja.bet.ar/",
    login: "https://www.betponcho-larioja.bet.ar/es/?profile=open",
  },
];

export function JurisdictionDialog({
  dialogRef,
  intent,
  registration,
  onRegister,
  onClose,
}) {
  const isRegistration = intent === "register";
  const title = useRef(null);

  useEffect(() => {
    if (isRegistration && dialogRef.current.open) title.current.focus();
  }, [dialogRef, isRegistration]);

  function destination(jurisdiction) {
    if (!isRegistration)
      return intent === "login" ? jurisdiction.login : jurisdiction.platform;

    const url = new URL(registration);
    for (const [name, value] of new URLSearchParams(window.location.search)) {
      if (/^utm_[a-z0-9_]+$/.test(name) && value && !url.searchParams.has(name)) {
        url.searchParams.set(name, value);
      }
    }
    url.searchParams.set("province", jurisdiction.slug);
    return url.href;
  }

  function closeFromBackdrop(event) {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="jurisdiction-dialog"
      aria-labelledby="jurisdiction-title"
      onClose={onClose}
      onClick={closeFromBackdrop}
    >
      <div className="jurisdiction-panel">
        <header className="jurisdiction-header">
          <form method="dialog" className="dialog-close">
            <button
              type="submit"
              className="close-dialog"
              aria-label="Cerrar selector"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </form>
          <h2 ref={title} id="jurisdiction-title" tabIndex={-1}>
            {isRegistration
              ? "Elegí tu provincia para registrarte"
              : "Elegí tu provincia"}
          </h2>
        </header>
        <ul className="jurisdiction-options">
          {jurisdictions.map((jurisdiction) => (
            <li key={jurisdiction.slug}>
              <a
                className="jurisdiction-link"
                href={destination(jurisdiction)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => dialogRef.current.close()}
              >
                <span>{jurisdiction.name}</span>
                <span className="jurisdiction-arrow" aria-hidden="true">
                  <ArrowUpRight size={22} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        {!isRegistration && (
          <p className="jurisdiction-register">
            ¿No tenés cuenta?{" "}
            <button type="button" onClick={onRegister}>
              Creá tu cuenta
            </button>
          </p>
        )}
      </div>
    </dialog>
  );
}
