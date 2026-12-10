import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 17 — Intentions implicites",
    description: "Partager une tâche, l'envoyer par courriel, l'ajouter à l'agenda et ouvrir le site du cours avec des intentions implicites, en classe.",
    keywords: ["laboratoire", "intentions", "ACTION_SEND", "mailto", "CalendarContract", "robolectric"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Partager une tâche, l'envoyer par courriel, l'ajouter à l'agenda et ouvrir le site du cours, avec des
                intentions implicites. Quatre tests Robolectric sont fournis.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo17-taches-intentions</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez
                qu'il compile avant de commencer. Les notions utiles sont dans les notes sur
                les <Link href="/module-9/intentions">intentions</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo17-taches-intentions</IC> : l'écran et ses boutons sont fournis.</li>
                <li>
                    Compléter <IC>intentionPartager</IC> : <IC>ACTION_SEND</IC>, <IC>text/plain</IC>, les extras et
                    <IC>createChooser</IC>.
                </li>
                <li>
                    Compléter <IC>intentionCourriel</IC> (<IC>ACTION_SENDTO</IC>, <IC>mailto:</IC> et <IC>EXTRA_EMAIL</IC>
                    en tableau) et <IC>intentionCalendrier</IC> (<IC>ACTION_INSERT</IC> et <IC>CalendarContract</IC>).
                </li>
                <li>
                    Compléter <IC>intentionSiteWeb</IC> (<IC>ACTION_VIEW</IC>) et <IC>Context.lancer</IC>
                    (<IC>try</IC> / <IC>catch</IC> de <IC>ActivityNotFoundException</IC>).
                </li>
                <li>
                    Tester chaque bouton sur l'émulateur (Gmail, Agenda, Chrome), et vérifier la <IC>Snackbar</IC> quand
                    aucune application ne répond.
                </li>
                <li>Exécuter <IC>IntentionsTest</IC> (Robolectric) : les 4 tests doivent être verts.</li>
            </ol>
            <ColoredBox title="Remise">
                Trois captures (le sélecteur de partage, le courriel prérempli et l'événement d'agenda), plus une capture
                des tests verts et le projet compressé en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les quatre intentions ouvrent la bonne application.</li>
                <li>L'application ne plante pas si aucune application ne répond.</li>
                <li>Les extras sont correctement remplis.</li>
                <li>Les 4 tests Robolectric passent.</li>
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
