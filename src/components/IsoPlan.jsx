import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink } from "lucide-react";
import planImg from "../ressources/images/testVue3d.png";
import "../ressources/IsoPlan.css";

// x / y : position du point en % de la largeur / hauteur de l'image
// url   : lien de l'iframe 3D de cet espace (à remplacer)
const SPACES = [
    { id: "colline", label: "La Colline", x: 77, y: 45, url: "https://shoootin.com/scan/6ac4b3117f82204a39d13809" },
    { id: "satellite", label: "Le Satellite", x: 62, y: 55, url: "https://shoootin.com/scan/6ac4b3117f82204a39d13809" },
    { id: "rooftop", label: "Rooftop", x: 43, y: 45, url: "https://shoootin.com/scan/6ac4b3117f82204a39d13809" },
];

// Mode réglage : ouvrir la page avec ?debug, puis cliquer sur le plan
const DEBUG = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("debug");

export default function IsoPlan({ title = "Plan des espaces" }) {
    const [active, setActive] = useState(null);
    const close = useCallback(() => setActive(null), []);

    const onImgClick = (e) => {
        if (!DEBUG) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (((e.clientX - r.left) / r.width) * 100).toFixed(1);
        const y = (((e.clientY - r.top) / r.height) * 100).toFixed(1);
        console.log(`{ x: ${x}, y: ${y} }`);
    };

    return (
        <section className="iso">
            <h2 className="iso-title">{title}</h2>

            <div className="iso-canvas">
                <img src={planImg} alt="" className="iso-img" onClick={onImgClick} />

                {SPACES.map((s) => (
                    <button
                        key={s.id}
                        type="button"
                        className={`iso-spot ${active?.id === s.id ? "iso-spot--active" : ""}`}
                        style={{ left: `${s.x}%`, top: `${s.y}%` }}
                        onClick={() => setActive(s)}
                        aria-label={`Voir ${s.label} en 3D`}
                    >
                        <span className="iso-spot__ring" />
                        <span className="iso-spot__dot" />
                        <span className="iso-spot__label">{s.label}</span>
                    </button>
                ))}
            </div>

            {active && <Viewer space={active} onClose={close} />}
        </section>
    );
}

function Viewer({ space, onClose }) {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    return createPortal(
        <div className="iso-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="iso-modal__panel" role="dialog" aria-modal="true" aria-label={space.label}>
                <header className="iso-modal__head">
                    <span>{space.label} · visite 3D</span>
                    <button type="button" className="iso-modal__close" onClick={onClose} aria-label="Fermer">
                        <X size={18} />
                    </button>
                </header>

                <div className="iso-modal__frame">
                    {!loaded && <span className="iso-modal__loading">Chargement…</span>}
                    <iframe
                        src={space.url}
                        title={`Plan 3D : ${space.label}`}
                        allow="fullscreen; xr-spatial-tracking"
                        allowFullScreen
                        onLoad={() => setLoaded(true)}
                        style={{ opacity: loaded ? 1 : 0 }}
                    />
                </div>

                <footer className="iso-modal__foot">
                    <a href={space.url} target="_blank" rel="noopener noreferrer">
                        Ouvrir dans un nouvel onglet <ExternalLink size={14} />
                    </a>
                </footer>
            </div>
        </div>,
        document.body
    );
}