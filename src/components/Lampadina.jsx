import Interruttore from "./Interruttore"

import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Lampadina() {

	const datiGlobali = useContext(LampadinaContext);
	console.log("Context: ", datiGlobali.isAccesa);

	function gestisciPulsante() {
		console.log("Qualcuno ha cliccato sull'interrutore");
		datiGlobali.setIsAccesa(!datiGlobali.isAccesa);
	}

	return (
		<div>
			<h2>Lampadina: {datiGlobali.isAccesa ? "💡 Accesa" : "⚫ Spenta"}</h2>

			<Interruttore stato={datiGlobali.isAccesa} onPress={gestisciPulsante} />
		</div>
	)
}

export default Lampadina
