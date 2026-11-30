
import { useState } from 'react';
import './App.css'
import Entete from './components/Entete.jsx'
import { brutes } from './donnees.js';
import { formaterDonnee } from './utils.js';
import Recherche from './components/Recherche.jsx';
import DonneesTrie from './components/DonneesTrie.jsx';

function App() {
    const donnees = formaterDonnee(brutes);
    const [value, setValue] = useState("");    
    return (
    <main>
        <Entete/>
        <Recherche value={value} setValue={setValue} ></Recherche>
        <DonneesTrie donnees={donnees} value={value}></DonneesTrie>
    </main>
    );
}
export default App
