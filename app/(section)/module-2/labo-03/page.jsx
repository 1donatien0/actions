import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgPanneauApercu from "@/public/img/module-2/panneau-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 3 — Carte de tâche",
    description: "Construire un composable CarteTache réutilisable avec Card, Row, Column, Icon, Text et Button, en classe.",
    keywords: ["laboratoire", "compose", "card", "row", "column", "preview", "modifier"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Construire un composable réutilisable, <IC>CarteTache</IC>, qui affiche une tâche : une icône d'état,
                le titre, la description, l'échéance et un bouton « Terminer ». Vous utiliserez <IC>Card</IC>,
                <IC>Row</IC>, <IC>Column</IC>, <IC>Icon</IC>, <IC>Text</IC>, <IC>Button</IC> et des modificateurs.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo03-carte-tache</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez
                qu'il compile avant de commencer. Les notions utiles sont dans les notes sur
                les <Link href="/module-2/composables">composables et modificateurs</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo03-carte-tache</IC>. La <IC>data class Tache</IC> et la fonction <IC>tachesExemple()</IC>
                    sont fournies, dans le dossier <IC>donnees</IC>.
                </li>
                <li>
                    Dans <IC>ui/CarteTache.kt</IC>, construire une <IC>Card</IC> de couleur <IC>secondaryContainer</IC>
                    si la tâche est terminée, et <IC>surfaceVariant</IC> sinon.
                </li>
                <li>
                    Dans une <IC>Row</IC>, placer l'icône d'état, <IC>CheckCircle</IC> ou <IC>Outlined.Circle</IC>,
                    avec une <IC>contentDescription</IC>. À côté, une <IC>Column</IC> avec <IC>weight(1f)</IC> contient
                    le titre (barré si la tâche est terminée), la description, puis l'échéance précédée de l'icône <IC>Event</IC>.
                </li>
                <li>
                    Afficher un bouton « Terminer » qui appelle <IC>onTerminer</IC>, seulement si la tâche n'est pas terminée.
                </li>
                <li>Créer deux fonctions <IC>@Preview</IC> : une tâche à faire et une tâche terminée.</li>
            </ol>
            <ColoredBox title="Remise">
                Une capture de l'aperçu montrant les deux états, plus le projet compressé en ZIP, sans le dossier
                <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>La capture à remettre</h2>
            <p>
                En mode <strong>Split</strong>, vos deux fonctions <IC>@Preview</IC> donnent deux vignettes, l'une sous l'autre.
                Faites une seule capture qui les montre toutes les deux.
            </p>
            <Figure
                src={imgPanneauApercu}
                alt="Éditeur d'Android Studio en mode Split. À gauche, le code de CarteProfil et de ses fonctions @Preview ; à droite, deux vignettes : CarteProfilPreview en thème clair, avec « Léa Tremblay » et « Programmation », puis la version Sombre. En haut à droite, le bouton Split est activé."
                caption="Deux fonctions @Preview, deux vignettes : c'est ce que votre capture doit montrer avec CarteTache."
                source="Android Studio, projet d'exemple du cours" />
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>La carte affiche toutes les informations de la tâche.</li>
                <li>Les deux états, à faire et terminée, se distinguent clairement, et pas seulement par la couleur.</li>
                <li>Les modificateurs sont bien utilisés (<IC>padding</IC>, <IC>weight</IC>, <IC>size</IC>), et le paramètre <IC>modifier</IC> est exposé.</li>
                <li>Les deux aperçus <IC>@Preview</IC> fonctionnent.</li>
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
