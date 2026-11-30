function Carte({ ville, nombreArbres}) {
    return (
        <article className="carte-ville">
        <h3>{ville}</h3>
        <p>Nombre d'arbres : {nombreArbres}</p>
        </article>
    )
}
export default Carte;