import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur la navigation entre les écrans avec Navigation Compose.",
    keywords: ["navigation", "navigation compose", "introduction", "objectifs", "routes"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 5 ouvre le deuxième mois du cours. Jusqu'ici, chaque application tenait sur un seul écran.
                Ce module relie plusieurs écrans avec Navigation Compose, dans une seule activité.
                La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Naviguer entre les écrans</strong> : une application à plusieurs écrans, Navigation Compose,
                    les routes typées et le retour en arrière.
                </li>
                <li>
                    <strong>Arguments et barre de navigation</strong> : plusieurs arguments, la barre de navigation,
                    la gestion de la pile et l'écran courant.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 9 se fait en classe, le laboratoire 10 à la maison.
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
                        <td>Rappel et questions sur le module 4 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Naviguer entre les écrans, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Arguments et barre de navigation, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 9 en classe : navigation de la liste de tâches, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 10, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>expliquer le rôle du <IC>NavController</IC>, du <IC>NavHost</IC> et de la pile de retour ;</li>
                <li>déclarer des routes typées avec <IC>@Serializable</IC> ;</li>
                <li>naviguer vers un écran en lui passant un argument ;</li>
                <li>passer des arguments de différents types à une destination ;</li>
                <li>construire une barre de navigation Material 3 ;</li>
                <li>contrôler la pile de retour avec <IC>popUpTo</IC>, <IC>launchSingleTop</IC> et <IC>restoreState</IC>.</li>
            </ul>
            <ColoredBox title="Rappel du module 4">
                <IC>LazyColumn</IC> et <IC>items(key)</IC> ; <IC>Scaffold</IC> et <IC>TopAppBar</IC> ;
                les composables sans état et leurs callbacks. Revoyez ces notions si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
