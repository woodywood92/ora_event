import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Box } from "lucide-react";
import "../ressources/BackToTop.css";

export default function VisitButton() {
    const { pathname } = useLocation();
    const onPage = pathname === "/nos-espaces";

    // Déjà sur la page : on fait défiler sans changer d'URL
    const handleClick = (e) => {
        if (!onPage) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document
            .getElementById("visite-virtuelle")
            ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };

    return (
        <Link
            to="/nos-espaces#visite-virtuelle"
            onClick={handleClick}
            className="btt btt--on btt--visit"
            aria-label="Aller à la visite virtuelle"
        >
            <span className="btt-visit__pulse" aria-hidden="true" />
            <Box size={18} />
            <span className="btt-visit__label">Visite 3D</span>
        </Link>
    );
}