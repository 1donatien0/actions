import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur la persistance des données avec Room et DataStore.",
    keywords: ["persistance", "room", "datastore", "introduction", "objectifs"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le <IC>ViewModel</IC> du module 6 survit à la rotation, mais pas à la fermeture de l'application.
                Le module 7 enregistre les données sur l'appareil, pour qu'elles soient toujours là au prochain
                lancement. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Base de données Room</strong> : pourquoi persister, Room, Room et <IC>Flow</IC>,
                    puis l'inspection de la base.
                </li>
                <li>
                    <strong>Préférences avec DataStore</strong> : DataStore, lire et écrire une préférence,
                    tout combiner, puis le premier lancement.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 13 se fait en classe, le laboratoire 14 à la maison.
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
                        <td>Rappel et questions sur le module 6 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Base de données Room, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Préférences avec DataStore, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 13 en classe : liste de tâches avec Room, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 14, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>choisir entre la mémoire, les préférences et une base de données ;</li>
                <li>déclarer une entité, un DAO et une base Room ;</li>
                <li>configurer KSP et les dépendances de Room ;</li>
                <li>expliquer le rôle de Preferences DataStore ;</li>
                <li>déclarer des clés et lire les préférences sous forme de <IC>Flow</IC> ;</li>
                <li>écrire une préférence avec <IC>edit</IC>.</li>
            </ul>
            <ColoredBox title="Rappel du module 6">
                <IC>ViewModel</IC> et <IC>StateFlow</IC> ; le dépôt et <IC>combine</IC> ; <IC>viewModelScope</IC> et
                <IC>viewModelFactory</IC>. Revoyez ces notions si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
