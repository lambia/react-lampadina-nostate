import LampadinaContext from "./contexts/LampadinaContext";
import Lampadina from "./components/Lampadina";
import { useState } from "react";

function App() {

	const [isAccesa, setIsAccesa] = useState(false);
	const [colore, setColore] = useState("red");

	const datiDaCondividere = {
		isAccesa,
		setIsAccesa,
		colore,
		setColore,
	};

	return (
		<LampadinaContext.Provider value={datiDaCondividere}>
			{/* Io qui mostro "Lampadina", ma se avete il router avrete <BrowserRouter> ecc.. */}
			<Lampadina />
		</LampadinaContext.Provider>
	)
}

export default App
