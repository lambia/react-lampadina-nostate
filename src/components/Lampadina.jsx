import Interruttore from "./Interruttore"

import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Lampadina() {

	const { isAccesa } = useContext(LampadinaContext);

	return (
		<div>
			<h2>Lampadina: {isAccesa ? "💡 Accesa" : "⚫ Spenta"}</h2>

			<Interruttore />
		</div>
	)
}

export default Lampadina
