import { useContext } from "react";
import LampadinaContext from "../contexts/LampadinaContext";

function Interruttore() {

	const { isAccesa, setIsAccesa } = useContext(LampadinaContext);

	function gestisciPulsante() {
		setIsAccesa(!isAccesa);
	}

	return (
		<button onClick={gestisciPulsante}>
			Clicca per {isAccesa ? "spegnere" : "accendere"}
		</button>
	);
}

export default Interruttore;