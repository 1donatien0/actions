import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 4 — Fiche de livre",
    description: "Assembler l'écran de détail d'un livre avec Column, Row, Box, Spacer, weight et les ressources, à la maison.",
    keywords: ["laboratoire", "compose", "box", "weight", "strings.xml", "stringResource", "défilement"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Assembler un écran complet : la fiche de détail d'un livre, avec sa couverture, son titre, son auteur,
                son année, son nombre de pages, son résumé et deux boutons d'action. Vous utiliserez <IC>Column</IC>,
                <IC>Row</IC>, <IC>Box</IC>, <IC>Spacer</IC> et <IC>weight</IC>, ainsi que les ressources
                (<IC>strings.xml</IC> et <IC>drawable</IC>).
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo04-fiche-livre</IC>. Les notions utiles sont dans les notes sur
                les <Link href="/module-2/mises-en-page">mises en page et les ressources</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo04-fiche-livre</IC>. La classe <IC>Livre</IC>, la fonction <IC>livresExemple()</IC>,
                    l'image <IC>couverture</IC> et toutes les chaînes de <IC>strings.xml</IC> sont fournies.
                </li>
                <li>Créer une <IC>Column</IC> défilante, avec <IC>verticalScroll</IC> et un <IC>padding</IC> de <IC>16.dp</IC>.</li>
                <li>
                    Dans une <IC>Box</IC>, placer l'image de couverture, avec des coins arrondis, et un badge
                    « Disponible » ou « Emprunté » aligné en haut à droite.
                </li>
                <li>
                    Créer les composables <IC>EnteteLivre</IC> (le titre, « par auteur », puis « année · pages »),
                    <IC>BadgeDisponibilite</IC> et <IC>BoutonsActions</IC>. Les deux boutons ont la même largeur, et
                    « Emprunter » est désactivé si le livre est déjà emprunté.
                </li>
                <li>
                    Ajouter le résumé sous un <IC>HorizontalDivider</IC>. Aucun texte n'est codé en dur :
                    utilisez <IC>stringResource</IC>, avec des paramètres au besoin.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures, en mode portrait et en mode paysage, plus le projet compressé en ZIP, sans le dossier
                <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>L'écran affiche toutes les informations du livre.</li>
                <li>Aucun texte n'est codé en dur : tout passe par <IC>stringResource</IC>, avec des paramètres.</li>
                <li>Le badge est placé avec <IC>Box</IC> et <IC>align</IC> ; les boutons se partagent la largeur avec <IC>weight</IC>.</li>
                <li>L'écran défile en mode paysage, et l'image a une <IC>contentDescription</IC>.</li>
            </ul>
            <ColoredBox title="Astuce">
                Pour tester le mode paysage sans tourner l'émulateur à chaque fois, ajoutez <IC>@PreviewScreenSizes</IC>
                sur une fonction d'aperçu.
            </ColoredBox>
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
                Le module 3 porte sur l'état et les interactions : l'état et la recomposition, puis la saisie,
                la remontée d'état et la rotation de l'écran. Remettez le laboratoire 4 avant le début de la séance.
            </p>
        </section>
    </>
}
