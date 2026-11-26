import { useContext } from "react";
import LampadinaContext from "./contexts/LampadinaContext";
import Lampadina from "./components/Lampadina";

function App() {

	const datiDaCondividere = {
		isAccesa: true,
		lang: "it"
	};

	return (
		<LampadinaContext.Provider value={datiDaCondividere}>
			{/* Io qui mostro "Lampadina", ma se avete il router avrete <BrowserRouter> ecc.. */}
			<Lampadina />
		</LampadinaContext.Provider>
	)
}

export default App
