import React, {useEffect} from 'react';
import { PHOTOS } from '../i18n';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import { Link, useLocation } from "react-router-dom";
import { Box, ArrowRight } from "lucide-react";
import '../ressources/NosEspaces.css';
import '../ressources/VirtualTour.css';

const LIEUX_IMG = [PHOTOS.auditorium, PHOTOS.meeting, PHOTOS.reception];
const MATTERPORT_EMBED_URL_PLATEAU =
	'https://shoootin.com/scan/6ac4b3117f82204a39d13809';


export default function NosEspaces() {
	const { t } = useSite();
	const routesCibles = ['/Colline', '/Satellite'];


	const { hash } = useLocation();

	useEffect(() => {
		if (hash !== "#visite-virtuelle") return;
		const id = setTimeout(() => {
			document.getElementById("visite-virtuelle")?.scrollIntoView({ behavior: "smooth", block: "start" });
		}, 300);
		return () => clearTimeout(id);
	}, [hash]);


	return (
		<div className="nos-espaces">
			<section className="nos-espaces-intro">
				<Reveal>
					<h1 className="nos-espaces-title">{t.nosEspacesPage.title}</h1>
				</Reveal>
				<Reveal className="nos-espaces-intro-reveal">
					<p className="nos-espaces-intro-text">{t.nosEspacesPage.intro}</p>
				</Reveal>
			</section>

			<section className="nos-espaces-content">
				<Reveal>
					<h2 className="nos-espaces-detail-title">
						{t.nosEspacesPage.detailTitle}
					</h2>
				</Reveal>

				<div className="nos-espaces-grid">
					{t.lieux.map((l, i) => {
						const destination = routesCibles[i] || '';

						return (
							<Reveal key={l.nom}>
								<Link
									to={destination}
									className="nos-espaces-card-link"
									style={{textDecoration: 'none', color: 'inherit'}}
								>
									<div className="nos-espaces-image">
										<img src={LIEUX_IMG[i]} alt={l.nom}/>
									</div>
									<p className="nos-espaces-tag">{l.tag}</p>
									<h3 className="nos-espaces-name">{l.nom}</h3>
									<p className="nos-espaces-description">{l.desc}</p>
								</Link>
							</Reveal>
						);
					})}
				</div>
				<section id="visite-virtuelle" className="vt">
					<Reveal variant="up" className="nos-espaces-virtual-tour">
						<div className="vt-head">
			<span className="vt-badge vt-item" style={{"--i": 0}}>
				<span className="vt-live"/>
				Matterport
			</span>
							<h2 className="vt-title vt-item" style={{"--i": 1}}>
								Votre visite immersive
							</h2>
							<p className="vt-text vt-item" style={{"--i": 2}}>
								Votre visite immersive Matterport est disponible.
							</p>
							<p className="vt-text vt-text--sub vt-item" style={{"--i": 3}}>
								Explorez Le Carré Vaugirard à 360°, depuis chez vous, avant votre venue.
							</p>
						</div>

						<div className="vt-frame vt-item" style={{"--i": 4}}>
							{MATTERPORT_EMBED_URL_PLATEAU ? (
								<iframe
									title="Visite virtuelle Le Carré Vaugirard"
									src={MATTERPORT_EMBED_URL_PLATEAU}
									allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
									allowFullScreen
									loading="lazy"
								/>
							) : (
								<div className="vt-placeholder">
					<span className="vt-orbit">
						<Box size={30} strokeWidth={1.5}/>
					</span>
									<p>Visite 3D en cours d'intégration</p>
								</div>
							)}
							<span className="vt-scan" aria-hidden="true"/>
						</div>

						{MATTERPORT_EMBED_URL_PLATEAU && (
							<div className="vt-actions vt-item" style={{"--i": 5}}>
								<a
									className="vt-cta"
									href={MATTERPORT_EMBED_URL_PLATEAU}
									target="_blank"
									rel="noopener noreferrer"
								>
									Ouvrir la visite <ArrowRight size={15}/>
								</a>
							</div>
						)}
					</Reveal>
				</section>
				{/*
				<Reveal className="nos-espaces-virtual-tour">
					<div className="nos-espaces-virtual-header">
						<h2 className="nos-espaces-virtual-title">
							{t.nosEspacesPage.virtualTourTitle}
						</h2>
						<p className="nos-espaces-virtual-address">
							255 rue de Vaugirard, 75015 Paris
						</p>
					</div>

					{MATTERPORT_EMBED_URL_PLATEAU ? (
						<div className="nos-espaces-virtual-embed">
							<iframe
								title="Visite virtuelle Le Carré Vaugirard"
								src={MATTERPORT_EMBED_URL_PLATEAU}
								className="w-full h-full"
								frameBorder="0"
								allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
								allowFullScreen
								loading="lazy"
							/>
						</div>
					) : (
						<div className="nos-espaces-virtual-placeholder">
							<p className="nos-espaces-virtual-placeholder-text">
								Visite virtuelle à venir — lien Matterport en attente
								d'intégration
							</p>
						</div>
					)}
				</Reveal>
*/}
			</section>
		</div>
	);
}
