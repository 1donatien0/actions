import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 9 — Navigation de la liste de tâches",
    description: "Relier l'écran de liste et l'écran de détail d'une tâche avec Navigation Compose et des routes typées, en classe.",
    keywords: ["laboratoire", "navigation compose", "navhost", "routes typées", "toRoute", "navigateUp"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Relier l'écran de liste et l'écran de détail d'une tâche avec Navigation Compose et des routes typées.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo09-taches-navigation</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez
                qu'il compile avant de commencer. Les notions utiles sont dans les notes sur
                la <Link href="/module-5/navigation">navigation entre les écrans</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo09-taches-navigation</IC>. <IC>EcranListe</IC>, <IC>EcranDetail</IC> et les
                    dépendances (<IC>navigation-compose</IC> et le plugin de sérialisation) sont fournis.
                </li>
                <li>
                    Dans <IC>navigation/Routes.kt</IC>, déclarer <IC>@Serializable object ListeRoute</IC> et
                    <IC>@Serializable data class DetailRoute(val id: Int)</IC>.
                </li>
                <li>
                    Dans <IC>AppTaches.kt</IC>, créer le <IC>navController</IC> avec <IC>rememberNavController()</IC>
                    et un <IC>NavHost</IC> avec <IC>startDestination = ListeRoute</IC>.
                </li>
                <li>
                    Un clic sur une tâche appelle <IC>navController.navigate(DetailRoute(id))</IC>. Dans
                    <IC>{"composable<DetailRoute>"}</IC>, lire l'argument avec <IC>toRoute()</IC> et afficher
                    <IC>EcranDetail</IC>.
                </li>
                <li>
                    Ajouter la flèche de retour (<IC>navigationIcon</IC>, <IC>Icons.AutoMirrored.Filled.ArrowBack</IC>),
                    qui appelle <IC>navigateUp()</IC>.
                </li>
                <li>Vérifier que le bouton Retour du système revient aussi à la liste.</li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures, la liste et le détail d'une tâche, plus le projet compressé en ZIP, sans le dossier
                <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Le clic sur une tâche ouvre le bon détail.</li>
                <li>Les routes sont typées avec <IC>@Serializable</IC>, et l'argument est lu avec <IC>toRoute()</IC>.</li>
                <li>La flèche de retour et le bouton Retour du système fonctionnent.</li>
                <li>Les écrans reçoivent des callbacks, pas le <IC>NavController</IC>.</li>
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
