import LampadinaContext from "./contexts/LampadinaContext";
import Lampadina from "./components/Lampadina";
import { useState } from "react";

function App() {

	const [isAccesa, setIsAccesa] = useState(false);

	const datiDaCondividere = {
		isAccesa,
		setIsAccesa
	};

	return (
		<LampadinaContext.Provider value={datiDaCondividere}>
			{/* Io qui mostro "Lampadina", ma se avete il router avrete <BrowserRouter> ecc.. */}
			<Lampadina />
		</LampadinaContext.Provider>
	)
}

export default App
