import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 10 — Navigation de la bibliothèque",
    description: "Ajouter une barre de navigation à trois onglets et deux écrans de détail avec arguments, à la maison.",
    keywords: ["laboratoire", "navigationbar", "onglets", "arguments", "popUpTo", "restoreState", "hasRoute"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Ajouter une barre de navigation à trois onglets (Catalogue, Auteurs, À propos) et deux écrans de détail
                qui reçoivent un argument : un <IC>Int</IC> pour la fiche d'un livre, une <IC>String</IC> pour les
                livres d'un auteur.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo10-bibliotheque-navigation</IC>. Les notions utiles sont dans
                les notes sur les <Link href="/module-5/barre-navigation">arguments et la barre de navigation</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo10-bibliotheque-navigation</IC>. Les routes, les écrans et la liste des onglets
                    sont fournis.
                </li>
                <li>
                    Compléter le <IC>NavHost</IC> : <IC>AuteursRoute</IC>, <IC>AProposRoute</IC>,
                    <IC>FicheRoute(id)</IC> et <IC>AuteurRoute(nom)</IC>.
                </li>
                <li>Brancher les clics : un livre ouvre <IC>FicheRoute(id)</IC>, un auteur ouvre <IC>AuteurRoute(nom)</IC>.</li>
                <li>
                    Observer la destination avec <IC>currentBackStackEntryAsState()</IC>, et sélectionner l'onglet
                    courant avec <IC>hierarchy</IC> et <IC>hasRoute</IC>.
                </li>
                <li>
                    Pour naviguer vers un onglet : <IC>{"popUpTo(start) { saveState = true }"}</IC>,
                    <IC>launchSingleTop = true</IC> et <IC>restoreState = true</IC>.
                </li>
                <li>Afficher la flèche de retour dans la <IC>TopAppBar</IC> seulement sur les écrans de détail.</li>
            </ol>
            <ColoredBox title="Remise">
                Cinq captures (les trois onglets, la fiche d'un livre et les livres d'un auteur), plus le projet
                compressé en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les trois onglets fonctionnent, et l'onglet courant est mis en évidence.</li>
                <li>La fiche d'un livre et les livres d'un auteur s'ouvrent avec le bon argument.</li>
                <li>Le Retour depuis un onglet ramène au Catalogue, sans pile infinie.</li>
                <li>La flèche de retour n'apparaît que sur les écrans de détail.</li>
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
                Le module 6 porte sur l'architecture MVVM : le <IC>ViewModel</IC> et l'état de l'écran, puis le flux
                unidirectionnel et le dépôt. Remettez le laboratoire 10 avant le début de la séance.
            </p>
        </section>
    </>
}
