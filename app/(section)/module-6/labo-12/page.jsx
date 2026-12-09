import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 12 — Bibliothèque avec ViewModel",
    description: "Construire le catalogue avec un dépôt et un CatalogueViewModel : recherche, filtre des favoris et quatre tests unitaires, à la maison.",
    keywords: ["laboratoire", "viewmodel", "repository", "combine", "stateIn", "filterchip", "viewModelFactory"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Construire le catalogue de la bibliothèque avec un dépôt et un <IC>CatalogueViewModel</IC> :
                une recherche par titre ou par auteur, et un filtre des favoris. Quatre tests unitaires sont fournis.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo12-bibliotheque-viewmodel</IC>. Les notions utiles sont dans
                les notes sur le <Link href="/module-6/udf-depot">flux unidirectionnel et le dépôt</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo12-bibliotheque-viewmodel</IC>. <IC>LivresRepository</IC> et son implémentation
                    en mémoire sont fournis.
                </li>
                <li>
                    Dans <IC>CatalogueViewModel</IC>, calculer <IC>uiState</IC> avec
                    <IC>combine(depot.livres(), recherche, seulementFavoris)</IC>, puis
                    <IC>stateIn(viewModelScope, WhileSubscribed(5_000), …)</IC>.
                </li>
                <li>
                    Compléter <IC>changerRecherche</IC>, <IC>afficherFavoris</IC> et <IC>basculerFavori</IC>,
                    ce dernier dans <IC>viewModelScope.launch</IC>.
                </li>
                <li>Dans l'écran, ajouter un champ de recherche et un <IC>FilterChip</IC> « Favoris seulement ».</li>
                <li>Exécuter <IC>CatalogueViewModelTest</IC> : les 4 tests doivent être verts.</li>
            </ol>
            <ColoredBox title="Remise">
                Des captures de la recherche, du filtre des favoris et des tests verts, plus le projet compressé en ZIP,
                sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les 4 tests unitaires passent.</li>
                <li>La recherche ignore la casse, et porte sur le titre et sur l'auteur.</li>
                <li>Les favoris sont basculés par le dépôt, et le filtre fonctionne.</li>
                <li>Le <IC>ViewModel</IC> est créé avec la fabrique (<IC>viewModelFactory</IC>).</li>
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
                Le module 7 porte sur la persistance des données : la base de données Room, puis les préférences avec
                DataStore. Remettez le laboratoire 12 avant le début de la séance.
            </p>
        </section>
    </>
}
