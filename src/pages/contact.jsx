import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Socials from "../components/about/socials";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/contact.css";

const Contact = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "contact");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Contact | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar active="contact" />
				<div className="content-wrapper">
					<div className="contact-logo-container">
						<div className="contact-logo">
							<Logo width={46} />
						</div>
					</div>

					<div className="contact-container">
						<div className="title contact-title">
							Para conectarte conmigo
						</div>

						<div className="subtitle contact-subtitle">
							Gracias por tu interés en contactarme. Agradezco tus comentarios, preguntas y sugerencias. Si tienes alguna pregunta o comentario específico, puedes escribirme directamente a
							&nbsp;{" "}
							<a href={`mailto:${INFO.main.email}`}>
								{INFO.main.email}
							</a>
							Me esfuerzo por responder a todos los mensajes en un plazo de 24 horas, aunque en épocas de mucho trabajo puede tardar más. También puedes usar el formulario de contacto de mi sitio web. Simplemente completa los campos y te responderé lo antes posible. Si prefieres conectar conmigo en redes sociales, puedes encontrarme en [X - ex Twitter: luisitohc]. Publico actualizaciones con regularidad e interactúo con mis seguidores allí, así que no dudes en contactarme. Gracias de nuevo por tu interés, ¡y espero tener noticias tuyas!
							
						</div>
					</div>

					<div className="socials-container">
						<div className="contact-socials">
							<Socials />
						</div>
					</div>

					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default Contact;
