import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 14 — Bibliothèque avec Room et DataStore",
    description: "Rendre le catalogue persistant : favoris dans Room, ordre de tri et filtre des favoris dans DataStore, à la maison.",
    keywords: ["laboratoire", "room", "datastore", "preferences", "combine", "tri", "favoris"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Rendre le catalogue persistant : les favoris sont enregistrés dans Room, et l'ordre de tri et le filtre
                des favoris dans DataStore. Tout doit être conservé après la fermeture de l'application.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo14-bibliotheque-room</IC>. Les notions utiles sont dans les notes
                sur les <Link href="/module-7/datastore">préférences avec DataStore</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo14-bibliotheque-room</IC> : l'entité <IC>Livre</IC>, la base et l'écran sont fournis.</li>
                <li>Ajouter au DAO la requête <IC>UPDATE livres SET favori = NOT favori WHERE id = :id</IC>.</li>
                <li>
                    Compléter <IC>PreferencesRepository</IC> : les clés <IC>tri</IC> et <IC>seulement_favoris</IC>,
                    la lecture avec <IC>{"data.map { }"}</IC> et l'écriture avec <IC>{"edit { }"}</IC>.
                </li>
                <li>
                    Dans <IC>CatalogueViewModel</IC>, combiner <IC>dao.tous()</IC>, <IC>preferences.tri</IC> et
                    <IC>preferences.seulementFavoris</IC> ; filtrer, puis trier.
                </li>
                <li>Brancher <IC>changerTri</IC>, <IC>afficherFavoris</IC> et <IC>basculerFavori</IC>.</li>
                <li>Fermer et rouvrir l'application : le tri, le filtre et les favoris sont conservés.</li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures, le tri par auteur et le filtre des favoris, plus le projet compressé en ZIP, sans le
                dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les favoris sont enregistrés dans Room.</li>
                <li>Le tri et le filtre sont enregistrés dans DataStore.</li>
                <li>Tout est conservé après la fermeture de l'application.</li>
                <li>Un seul état est calculé, avec <IC>combine</IC>.</li>
            </ul>
        </section>

        <section>
            <h2>Barème</h2>
            <p>
                Le laboratoire est noté sur 20 points : fonctionnalité 10, qualité du code 4,
                accessibilité et bonnes pratiques 4, remise 2.
            </p>
        </section>

        <section>
            <h2>Prochaine séance</h2>
            <p>
                La séance suivante est la révision, puis l'examen 2. Il porte sur les modules 5, 6 et 7.
                Remettez le laboratoire 14 avant le début de cette séance.
            </p>
        </section>
    </>
}
