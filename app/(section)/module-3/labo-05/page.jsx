import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 5 — Tâches interactives",
    description: "Rendre une liste de tâches interactive avec remember, mutableStateOf et mutableStateListOf, en classe.",
    keywords: ["laboratoire", "état", "mutableStateListOf", "copy", "switch", "rememberSaveable"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Rendre la liste de tâches interactive : cocher une tâche, afficher le nombre de tâches restantes
                et masquer les tâches terminées. Vous utiliserez <IC>remember</IC>, <IC>mutableStateOf</IC> et
                <IC>mutableStateListOf</IC>.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo05-taches-etat</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez qu'il
                compile avant de commencer. Les notions utiles sont dans les notes sur
                l'<Link href="/module-3/etat">état et la recomposition</Link>. Pour <IC>rememberSaveable</IC>, utilisé par
                le <IC>Switch</IC>, voyez les notes sur la <Link href="/module-3/saisie">saisie, la remontée d'état
                et la rotation</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo05-taches-etat</IC>. Le composable <IC>CarteTache</IC>, avec sa case à cocher,
                    est fourni ; il ne contient aucun état.
                </li>
                <li>
                    Dans <IC>EcranTaches</IC>, remplacer la liste ordinaire par un <IC>mutableStateListOf</IC>
                    mémorisé avec <IC>remember</IC>.
                </li>
                <li>Quand on coche une tâche, la remplacer par <IC>t.copy(terminee = !t.terminee)</IC>.</li>
                <li>Afficher « X tâche(s) restante(s) », mis à jour automatiquement.</li>
                <li>
                    Ajouter un <IC>Switch</IC> « Masquer les terminées », dont l'état est gardé avec
                    <IC>rememberSaveable</IC>, qui filtre l'affichage.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Une courte vidéo, ou trois captures : avant, après avoir coché une tâche, et avec les tâches terminées
                masquées. Ajoutez le projet compressé en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Cocher une tâche la marque terminée et met à jour le compteur.</li>
                <li>Le <IC>Switch</IC> masque et réaffiche les tâches terminées.</li>
                <li>L'état est correctement déclaré (<IC>remember</IC>, <IC>mutableStateListOf</IC>, <IC>by</IC>).</li>
                <li>La <IC>data class</IC> est modifiée avec <IC>copy()</IC>, jamais par mutation.</li>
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
