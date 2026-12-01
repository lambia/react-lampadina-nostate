import { createContext, useContext, useState } from "react";

const LampadinaContext = createContext();

// Definiamo un componente custom Provider
function LampadinaProvider({ children }) {
	// Aggiungiamo le varibili di stato che vogliamo condividere
	const [isAccesa, setIsAccesa] = useState(false);
	const [colore, setColore] = useState("red");

	//Creo oggetto d'appoggio con tutti i getter e setter, da condividere
	const datiDaCondividere = {
		isAccesa,
		setIsAccesa,
		colore,
		setColore,
	};

	//Restituisco il componente vero e proprio da usare in app
	return (
		<LampadinaContext.Provider value={datiDaCondividere} >
			{children}
		</LampadinaContext.Provider>
	);
}

// Definiamo un custom hook per consumare il contesto
function useLampadina() {
	return useContext(LampadinaContext);
}

export { LampadinaProvider, useLampadina };