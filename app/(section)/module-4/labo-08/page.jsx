import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 8 — Catalogue de livres (Material 3)",
    description: "Structurer un écran Material 3 avec Scaffold, grille adaptative, AlertDialog et Snackbar, à la maison.",
    keywords: ["laboratoire", "scaffold", "lazyverticalgrid", "alertdialog", "snackbar", "material 3"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Structurer un écran Material 3 complet : <IC>Scaffold</IC>, <IC>TopAppBar</IC>, bouton
                flottant, grille adaptative, <IC>AlertDialog</IC> et <IC>Snackbar</IC>. Ce laboratoire se
                termine à la maison. Le projet de départ s'appelle <IC>labo08-catalogue-livres</IC>.
                Les notions utiles sont dans les notes sur
                le <Link href="/module-4/material">Scaffold et Material 3</Link>. La grille adaptative est expliquée
                dans les notes sur les <Link href="/module-4/listes">listes paresseuses</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo08-catalogue-livres</IC>. <IC>CarteLivre</IC> et <IC>livresExemple()</IC> sont
                    fournies.
                </li>
                <li>
                    Placer l'écran dans un <IC>Scaffold</IC> avec une <IC>TopAppBar</IC> « Bibliothèque (N) »
                    et un <IC>FloatingActionButton</IC> qui ajoute un livre en tête de liste.
                </li>
                <li>
                    Afficher les livres dans une <IC>{"LazyVerticalGrid(GridCells.Adaptive(160.dp))"}</IC> en
                    appliquant <IC>innerPadding</IC>.
                </li>
                <li>
                    Le bouton supprimer ouvre un <IC>AlertDialog</IC> de confirmation. L'état se nomme
                    <IC>aSupprimer</IC> et son type est <IC>Livre?</IC>.
                </li>
                <li>
                    Après la suppression, afficher une <IC>Snackbar</IC> « … supprimé » avec l'action
                    « Annuler », qui remet le livre à sa place.
                </li>
                <li>Tester en mode sombre et en mode paysage.</li>
            </ol>
            <ColoredBox title="Remise">
                Cinq captures : portrait, paysage, dialogue, Snackbar et mode sombre. Ajoutez le projet
                compressé en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>
                    Le <IC>Scaffold</IC> est complet : <IC>TopAppBar</IC>, bouton flottant,
                    <IC>SnackbarHost</IC>, et <IC>innerPadding</IC> est appliqué.
                </li>
                <li>La grille s'adapte à la largeur.</li>
                <li>La suppression est confirmée par un <IC>AlertDialog</IC>, et Annuler restaure le livre.</li>
                <li>Seules les couleurs du thème sont utilisées, et l'écran reste correct en mode sombre.</li>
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
                La séance suivante est la révision, puis l'examen 1. Il porte sur les modules 2, 3 et 4.
                Le module 1 n'y est pas repris. Remettez le laboratoire 8 avant le début de cette séance.
            </p>
        </section>
    </>
}
