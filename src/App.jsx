
import { useState } from 'react';
import './App.css'
import Carte from './components/Carte.jsx';
import Entete from './components/Entete.jsx'
import { brutes } from './donnees.js';
import { formaterDonnee } from './utils.js';
import Recherche from './components/Recherche.jsx';

function App() {
    const donnees = formaterDonnee(brutes);
    const [value, setValue] = useState("");
    console.log(donnees)
    const donneesTrie = donnees.filter((p)=>{
        return p.nom.includes(value)
    });
    return (
    <main>
        <Entete/>
        <Recherche value={value} setValue={setValue} ></Recherche>
        {donneesTrie.map((parc) => (
            <Carte key={parc.id} ville={parc.nom} nombreArbres={parc.annee_plantation} />
        ))}
    </main>
    );
}
export default App
