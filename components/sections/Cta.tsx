import { CONTACT_EMAIL } from "@/lib/site";
import { v } from "@/lib/vars";

export function Cta() {
	return (
		<section className="cta" id="contato" data-sec>
			<div className="stick">
				<div className="in-wrap">
					<svg
						className="mark"
						id="ctaMark"
						viewBox="-560 -80 1320 420"
						aria-hidden="true"
					>
						<line
							className="guide"
							x1="-560"
							y1="16"
							x2="760"
							y2="16"
						/>
						<line
							className="guide"
							x1="-560"
							y1="120"
							x2="760"
							y2="120"
						/>
						<line
							className="guide"
							x1="-560"
							y1="224"
							x2="760"
							y2="224"
						/>
						<path
							pathLength={1}
							style={v({ "--f": ".706" })}
							d="M16 340 V0"
						/>
						<path
							pathLength={1}
							style={v({ "--f": ".413" })}
							d="M-560 16 H140 A44 44 0 0 1 184 60 V120 H32"
						/>
						<path
							pathLength={1}
							style={v({ "--f": ".263" })}
							d="M760 224 H0"
						/>
					</svg>
					<h2>Existe uma forma mais inteligente de operar.</h2>
					<p>
						Vamos descobrir como ela pode funcionar na sua empresa.
					</p>
					<button className="btn" type="button" data-contact="fim">
						Conversar com a Epoch <span className="ar">→</span>
					</button>
					{CONTACT_EMAIL ? (
						<a
							className="mail"
							href={"mailto:" + CONTACT_EMAIL}
							style={{ textDecoration: "none" }}
						>
							{CONTACT_EMAIL}
						</a>
					) : (
						<span className="mail">
							contato · contato@epochstudio.com.br
						</span>
					)}
				</div>
			</div>
		</section>
	);
}
