import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur les intentions, les permissions et les notifications.",
    keywords: ["intentions", "intent", "permissions", "notifications", "introduction", "objectifs"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Une application n'est pas seule sur le téléphone. Le module 9 lui apprend à confier une tâche à une autre
                application, comme envoyer un courriel ou ajouter un événement à l'agenda, et à demander poliment les
                permissions dont elle a besoin. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Les intentions</strong> : ce qu'est une intention, le partage, le courriel, l'agenda et le Web,
                    puis le cas où aucune application ne répond.
                </li>
                <li>
                    <strong>Permissions et notifications</strong> : les permissions, la demande à l'exécution,
                    les notifications, puis ce qu'on peut faire sans permission.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 17 se fait en classe, le laboratoire 18 à la maison.
                </li>
            </ol>
        </section>

        <section>
            <h2>Déroulement de la séance</h2>
            <table>
                <thead>
                    <tr>
                        <th>Horaire</th>
                        <th>Activité</th>
                        <th>Durée</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>0 h 00 – 0 h 10</td>
                        <td>Rappel et questions sur le module 8 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Les intentions, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Permissions et notifications, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 17 en classe : intentions implicites, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 18, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>distinguer une intention explicite d'une intention implicite ;</li>
                <li>partager du texte avec <IC>ACTION_SEND</IC> et un sélecteur ;</li>
                <li>préparer un courriel, un événement d'agenda et ouvrir une page Web ;</li>
                <li>distinguer les permissions normales des permissions à l'exécution ;</li>
                <li>suivre le parcours recommandé pour demander une permission ;</li>
                <li>demander <IC>POST_NOTIFICATIONS</IC> depuis Compose.</li>
            </ul>
            <ColoredBox title="Rappel">
                Toute l'application tient dans une seule activité, <IC>MainActivity</IC>, et Navigation Compose
                relie nos écrans (module 5). La <IC>Snackbar</IC> sert à informer l'utilisateur (module 4).
            </ColoredBox>
        </section>
    </>
}
