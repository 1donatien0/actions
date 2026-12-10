import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 16 — Recherche de livres (Open Library)",
    description: "Chercher des livres dans Open Library et afficher leurs couvertures avec Coil, avec cinq tests unitaires, à la maison.",
    keywords: ["laboratoire", "open library", "@SerialName", "user-agent", "coil", "AsyncImage", "network inspector"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Chercher des livres dans Open Library et afficher leurs couvertures avec Coil. Cinq tests unitaires sont
                fournis, dont un qui vérifie la lecture du JSON.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo16-livres-api</IC>. Les notions utiles sont dans les notes sur
                la <Link href="/module-8/recherche-coil">recherche et les images avec Coil</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo16-livres-api</IC>, et essayer
                    <IC>https://openlibrary.org/search.json?q=jules+verne&amp;limit=3</IC> dans un navigateur.
                </li>
                <li>
                    Ajouter <IC>@SerialName</IC> aux propriétés des DTO dont le nom diffère du JSON : <IC>numFound</IC>,
                    <IC>author_name</IC>, <IC>first_publish_year</IC> et <IC>cover_i</IC>.
                </li>
                <li>
                    Annoter <IC>LivresApi</IC> (<IC>@GET("search.json")</IC> et trois <IC>@Query</IC>), et construire
                    Retrofit avec un intercepteur qui ajoute le <IC>User-Agent</IC>.
                </li>
                <li>Compléter <IC>rechercher()</IC> dans le <IC>ViewModel</IC> : <IC>Aucun</IC>, <IC>Resultats</IC> ou <IC>Erreur</IC>.</li>
                <li>Remplacer l'image fixe par <IC>AsyncImage</IC>, avec <IC>placeholder</IC> et <IC>error</IC>.</li>
                <li>
                    Exécuter <IC>RechercheViewModelTest</IC> : les 5 tests doivent être verts. Observer les requêtes dans
                    le Network Inspector.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures, des résultats avec leurs couvertures et une recherche sans résultat, plus une capture des
                tests verts et le projet compressé en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>La recherche se lance depuis la touche du clavier.</li>
                <li>Les couvertures s'affichent, et l'image de remplacement sinon.</li>
                <li>Les états <IC>Aucun</IC> et <IC>Erreur</IC> sont gérés.</li>
                <li>Les 5 tests unitaires passent.</li>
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
                Le module 9 porte sur les intentions et les permissions : les intentions, puis les permissions et les
                notifications. Remettez le laboratoire 16 avant le début de la séance.
            </p>
        </section>
    </>
}
