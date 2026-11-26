import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import LampadinaContext from './contexts/LampadinaContext';

const datiDaCondividere = {
	isAccesa: true,
	lang: "it"
};

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<LampadinaContext.Provider value={datiDaCondividere}>
			<App />
		</LampadinaContext.Provider>
	</StrictMode>,
)
