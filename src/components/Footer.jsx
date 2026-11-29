import React from "react";
import { Instagram } from "lucide-react";
import { useSite } from "../context/SiteContext";
import "../ressources/Footer.css";

export default function Footer() {
	const { t } = useSite();
	return (
		<footer className="footer">
			<span>{t.footer}</span>
			<div className="footer__right">
				<a
					href="https://www.instagram.com/lecarrevaugirard/"
					target="_blank"
					rel="noopener noreferrer"
					className="footer__social"
					aria-label="Instagram Ora Events"
				>
					<Instagram size={18} />
				</a>
				<span>© {new Date().getFullYear()}</span>
			</div>
		</footer>
	);
}