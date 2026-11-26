import Interruttore from "./components/Interruttore"

import { useContext } from "react";
import LampadinaContext from "./contexts/LampadinaContext";

function App() {

	const datiGlobali = useContext(LampadinaContext);
	console.log("Context: ", datiGlobali);

	function gestisciPulsante() {
		console.log("Qualcuno ha cliccato sull'interrutore");
	}

	return (
		<div>
			<h2>Lampadina: {datiGlobali.isAccesa ? "💡 Accesa" : "⚫ Spenta"}</h2>

			{/* <button onClick={gestisciInterruttore}>
				Clicca per {accesa ? "spegnere" : "accendere"}
			</button> */}

			<Interruttore stato={datiGlobali.isAccesa} onPress={gestisciPulsante} />
		</div>
	)
}

export default App
