import Interruttore from "./Interruttore"

import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Lampadina() {

	const { isAccesa, colore } = useContext(LampadinaContext);

	return (
		<div>
			<h2>Lampadina: {isAccesa ? "💡 Accesa" : "⚫ Spenta"}</h2>
			{isAccesa && <h3 className={colore}>Colore {colore}</h3>}

			<Interruttore />
		</div>
	)
}

export default Lampadina
