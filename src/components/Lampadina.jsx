import Interruttore from "./Interruttore"

import { useLampadina } from "../contexts/LampadinaContext";

function Lampadina() {

	const { isAccesa, colore } = useLampadina();

	return (
		<div>
			<h2>Lampadina: {isAccesa ? "💡 Accesa" : "⚫ Spenta"}</h2>
			{isAccesa && <h3 className={colore}>Colore {colore}</h3>}

			<Interruttore />
		</div>
	)
}

export default Lampadina
