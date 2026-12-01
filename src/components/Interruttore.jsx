import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Interruttore() {

	const { isAccesa, setIsAccesa, colore, setColore } = useContext(LampadinaContext);

	function gestisciPulsante() {
		setIsAccesa(!isAccesa);
	}

	function gestisciColore(event) {
		setColore(event.target.value);
	}

	return (
		<>
			<button onClick={gestisciPulsante}>
				Clicca per {isAccesa ? "spegnere" : "accendere"}
			</button>

			<select value={colore} onChange={gestisciColore}>
				<option value="yellow">Giallo</option>
				<option value="red">Rosso</option>
				<option value="green">Verde</option>
			</select>
		</>
	);
}

export default Interruttore;