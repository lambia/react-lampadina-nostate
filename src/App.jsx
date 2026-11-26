import { useState } from "react";
import Interruttore from "./components/Interruttore"

function App() {

	const [accesa, setAccesa] = useState(false);

	// function gestisciInterruttore() {
	// }

	function gestisciPulsante() {
		console.log("Qualcuno ha cliccato sull'interrutore");
		setAccesa(!accesa);
	}

	return (
		<div>
			<h2>Lampadina: {accesa ? "💡 Accesa" : "⚫ Spenta"}</h2>

			{/* <button onClick={gestisciInterruttore}>
				Clicca per {accesa ? "spegnere" : "accendere"}
			</button> */}

			<Interruttore stato={accesa} onPress={gestisciPulsante} />
		</div>
	)
}

export default App
