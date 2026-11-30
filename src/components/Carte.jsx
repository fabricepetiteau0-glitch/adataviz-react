import { useState } from "react";

function Carte({ ville, nombreArbres}) {
    const [ouvert, setOuvert] = useState(false);
    return (
        <>
        <article className="carte-ville">
        <h3>{ville}</h3>
        <p>Nombre d'arbres : {nombreArbres}</p>
        </article>
        <button type="button" onClick={() => setOuvert(!ouvert)}>{ouvert ? "Masquer les détails" : "Voir les détails"}</button>
        </>
    )
}
export default Carte;