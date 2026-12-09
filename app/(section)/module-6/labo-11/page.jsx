import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 11 — Liste de tâches avec ViewModel",
    description: "Déplacer l'état de la liste de tâches dans un ViewModel exposé par un StateFlow, et le vérifier avec six tests unitaires, en classe.",
    keywords: ["laboratoire", "viewmodel", "stateflow", "uistate", "tests unitaires", "rotation"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Déplacer l'état de la liste de tâches dans un <IC>TachesViewModel</IC> exposé par un <IC>StateFlow</IC>,
                et le vérifier avec les six tests unitaires fournis.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo11-taches-viewmodel</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez
                qu'il compile avant de commencer. Les notions utiles sont dans les notes sur
                le <Link href="/module-6/viewmodel">ViewModel et l'état de l'écran</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo11-taches-viewmodel</IC> et lancer <IC>TachesViewModelTest</IC> : au départ, les tests échouent.</li>
                <li>Compléter <IC>TachesUiState</IC> avec les propriétés calculées <IC>visibles</IC> et <IC>restantes</IC>.</li>
                <li>
                    Compléter les événements du <IC>TachesViewModel</IC> avec <IC>{"_uiState.update { }"}</IC> :
                    <IC>ajouter</IC> (seulement si le titre n'est pas vide), <IC>basculer</IC>, <IC>supprimer</IC>
                    et <IC>masquerTerminees</IC>.
                </li>
                <li>
                    Dans <IC>EcranTaches</IC>, remplacer l'état local par <IC>vm: TachesViewModel = viewModel()</IC>
                    et <IC>collectAsStateWithLifecycle()</IC>.
                </li>
                <li>
                    Créer <IC>EcranTachesContenu</IC>, sans état, et le brancher avec <IC>vm::ajouter</IC>,
                    <IC>vm::basculer</IC>, etc.
                </li>
                <li>Relancer les tests : les 6 tests doivent être verts. Tourner l'émulateur : rien n'est perdu.</li>
            </ol>
            <ColoredBox title="Remise">
                Une capture des tests verts et une capture de l'écran, plus le projet compressé en ZIP, sans le
                dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les 6 tests unitaires passent.</li>
                <li>L'état se trouve uniquement dans le <IC>ViewModel</IC>, dans un <IC>StateFlow</IC>.</li>
                <li>L'écran est séparé en une partie avec état et une partie sans état.</li>
                <li>L'état survit à la rotation.</li>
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
