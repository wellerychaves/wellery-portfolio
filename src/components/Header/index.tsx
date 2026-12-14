import { useState } from "react";
import type { HeaderProps } from "../../@types/types";
import Burguer from "../Burguer";
import Logo from "../Logo";
import { DesktopHeader, MobileHeader } from "./styles";

const Header: React.FC<HeaderProps> = ({ aboutRef, techsRef, portfolioRef, contactRef }) => {
	const [isChecked, setIsChecked] = useState(false);
	const handleClick = () => {
		setIsChecked(!isChecked);
	};

	/* scrollTo functions */
	const adiantaVida = (ref: React.RefObject<HTMLElement>) => {
		const windowWidth = window.innerWidth <= 768 ? 60 : 80;

		if (ref.current !== null) {
			return ref.current.getBoundingClientRect().top + window.pageYOffset - windowWidth;
		}
	};

	const scrollToSection = (section: string) => {
		const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

		if (section === "about") {
			window.scrollTo({ top: adiantaVida(aboutRef), behavior });
		} else if (section === "techs") {
			window.scrollTo({ top: adiantaVida(techsRef), behavior });
		} else if (section === "portifolio") {
			window.scrollTo({
				top: adiantaVida(portfolioRef),
				behavior
			});
		} else if (section === "contact") {
			window.scrollTo({
				top: adiantaVida(contactRef),
				behavior
			});
		}
		handleClick();
	};

	return (
		<>
			<MobileHeader>
				<div className="content">
					<Logo />
					<Burguer onClick={handleClick} isOpen={isChecked} />
				</div>
				<span className="border" />

				{isChecked ? (
					<nav className="navBar">
						<ul>
							<li className="navBar_li">
								<button className="buttonReset" type="button" onClick={() => scrollToSection("about")}>
									About Me
								</button>
							</li>
							<li className="navBar_li">
								<a
									className="buttonReset"
									href="https://blog.wellery.cc"
									target="_blank"
									rel="noopener noreferrer"
								>
									Blog
								</a>
							</li>
							<li className="navBar_li">
								<button className="buttonReset" type="button" onClick={() => scrollToSection("techs")}>
									Techs
								</button>
							</li>
							{/*<li className="navBar_li">
								<button
									className="buttonReset"
									type="button"
									onClick={() => scrollToSection("portifolio")}
								>
									Portifolio
								</button>
							</li>*/}
							<li className="navBar_li">
								<button
									className="buttonReset"
									type="button"
									onClick={() => scrollToSection("contact")}
								>
									Contact
								</button>
							</li>
						</ul>
					</nav>
				) : null}
			</MobileHeader>

			<DesktopHeader>
				<div className="content">
					<Logo />
					<nav className="navBar">
						<ul className="navBar_ul">
							<li className="navBar_li">
								<button type="button" className="buttonReset" onClick={() => scrollToSection("about")}>
									About Me
								</button>
							</li>
							<li className="navBar_li">
								<a
									className="buttonReset"
									href="https://blog.wellery.cc"
									target="_blank"
									rel="noopener noreferrer"
								>
									Blog
								</a>
							</li>
							<li>
								<button type="button" className="buttonReset" onClick={() => scrollToSection("techs")}>
									Techs
								</button>
							</li>
							{/*<li>
								<button
									type="button"
									className="buttonReset"
									onClick={() => scrollToSection("portifolio")}
								>
									Portifolio
								</button>
							</li>*/}
							<li>
								<button
									type="button"
									className="buttonReset"
									onClick={() => scrollToSection("contact")}
								>
									Contact-me
								</button>
							</li>
						</ul>
					</nav>
				</div>
			</DesktopHeader>
		</>
	);
};

export default Header;
