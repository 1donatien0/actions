import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 13 — Liste de tâches avec Room",
    description: "Enregistrer les tâches dans une base Room pour qu'elles restent après la fermeture de l'application, en classe.",
    keywords: ["laboratoire", "room", "entity", "dao", "database inspector", "APPLICATION_KEY"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Enregistrer les tâches dans une base Room, pour qu'elles restent après la fermeture de l'application.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo13-taches-room</IC> ; il reprend la solution du laboratoire 11. Ouvrez-le avec
                <strong> File › Open</strong> et vérifiez qu'il compile avant de commencer. Les notions utiles sont dans
                les notes sur la <Link href="/module-7/room">base de données Room</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo13-taches-room</IC> : Room et KSP sont déjà configurés dans Gradle.</li>
                <li>
                    Faire de <IC>Tache</IC> une entité : <IC>@Entity(tableName = "taches")</IC> et
                    <IC>@PrimaryKey(autoGenerate = true) val id: Int = 0</IC>.
                </li>
                <li>
                    Écrire <IC>TacheDao</IC> : <IC>{"toutes(): Flow<List<Tache>>"}</IC>, puis <IC>inserer</IC>,
                    <IC>mettreAJour</IC> et <IC>supprimer</IC>, en <IC>suspend</IC>.
                </li>
                <li>
                    Écrire <IC>TachesDatabase</IC>, avec une seule instance, et brancher le <IC>ViewModel</IC> sur le DAO :
                    <IC>combine(dao.toutes(), masquer)</IC> puis <IC>stateIn</IC>.
                </li>
                <li>Créer la fabrique avec <IC>APPLICATION_KEY</IC>, et l'utiliser dans <IC>viewModel(factory = …)</IC>.</li>
                <li>Vérifier les données dans le Database Inspector, puis fermer et rouvrir l'application.</li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures, l'application et le Database Inspector, plus le projet compressé en ZIP, sans le dossier
                <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les tâches restent après la fermeture de l'application.</li>
                <li>L'entité, le DAO (<IC>Flow</IC> et <IC>suspend</IC>) et la base sont correctement annotés.</li>
                <li>La base est un singleton, et la fabrique utilise <IC>APPLICATION_KEY</IC>.</li>
                <li>Les écritures se font dans <IC>viewModelScope.launch</IC>.</li>
            </ul>
        </section>

        <section>
            <h2>Barème</h2>
            <p>
                Le laboratoire est noté sur 20 points : fonctionnalité 10, qualité du code 4,
                accessibilité et bonnes pratiques 4, remise 2.
            </p>
        </section>
    </>
}
