import { LampadinaProvider } from "./contexts/LampadinaContext";
import Lampadina from "./components/Lampadina";

function App() {


	return (
		<LampadinaProvider>
			{/* Io qui mostro "Lampadina", ma se avete il router avrete <BrowserRouter> ecc.. */}
			<Lampadina />
		</LampadinaProvider>
	)
}

export default App
