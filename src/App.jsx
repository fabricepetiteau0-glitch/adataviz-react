
import './App.css'
import Carte from './carte';
import Entete from './Entete'
import { brutes } from './donnees';
import { formaterDonnee } from './utils';

function App() {
    const donnees = formaterDonnee(brutes) 
    console.log(donnees)
 return (
    <main>
        <Entete/>
        {donnees.map((parc) => (
        <Carte key={parc.id} ville={parc.nom} nombreArbres={parc.annee_plantation} />
        ))}
        
        

    </main>

 );
}
export default App
