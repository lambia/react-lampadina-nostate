import Interruttore from "./Interruttore"

import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Lampadina() {

	const { isAccesa, setIsAccesa } = useContext(LampadinaContext);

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
