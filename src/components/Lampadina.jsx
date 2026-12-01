import Interruttore from "./Interruttore"

import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Lampadina() {

	const datiGlobali = useContext(LampadinaContext);

	const isAccesa = datiGlobali.isAccesa;
	const setIsAccesa = datiGlobali.setIsAccesa;

	function gestisciPulsante() {
		setIsAccesa(!isAccesa);
	}

	return (
		<div>
			<h2>Lampadina: {isAccesa ? "💡 Accesa" : "⚫ Spenta"}</h2>

			<Interruttore stato={isAccesa} onPress={gestisciPulsante} />
		</div>
	)
}

export default Lampadina
