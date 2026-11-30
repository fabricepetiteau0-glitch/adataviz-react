import Carte from "./Carte.jsx"

function DonneesTrie ({ donnees, value }) {
    const donneesTrie = donnees.filter((p)=>{
        return p.nom.includes(value)
    });
    return (
        <>
             {donneesTrie.map((parc) => (
                <Carte key={parc.id} ville={parc.nom} nombreArbres={parc.annee_plantation} />
            ))}
        </>
    )
}
export default DonneesTrie;