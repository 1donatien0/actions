import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur les fondements de Jetpack Compose.",
    keywords: ["jetpack compose", "introduction", "objectifs", "déclaratif"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 2 tient en une séance de 3 heures, la deuxième semaine. Il s'appuie sur le module 1 :
                un projet Compose qui s'exécute, et les bases de Kotlin. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Fonctions composables et modificateurs</strong> : penser en Compose, les composables
                    de base, les modificateurs et la prévisualisation.
                </li>
                <li>
                    <strong>Mises en page et ressources</strong> : <IC>Column</IC>, <IC>Row</IC> et <IC>Box</IC>,
                    l'alignement et l'espacement, les ressources, puis un écran complet.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 3 se fait en classe, le laboratoire 4 à la maison.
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
                        <td>Rappel et questions sur le module 1 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Fonctions composables et modificateurs, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Mises en page et ressources, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 3 en classe : carte de tâche, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 4, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>expliquer le principe d'une interface déclarative ;</li>
                <li>écrire des fonctions <IC>@Composable</IC> et les combiner ;</li>
                <li>afficher du texte, des images, des icônes et des boutons ;</li>
                <li>disposer des éléments avec <IC>Column</IC>, <IC>Row</IC> et <IC>Box</IC> ;</li>
                <li>aligner et espacer les éléments avec <IC>Arrangement</IC>, <IC>Alignment</IC> et <IC>Spacer</IC> ;</li>
                <li>répartir l'espace avec <IC>Modifier.weight</IC>.</li>
            </ul>
            <ColoredBox title="Rappel du module 1">
                Un projet Compose et son <IC>setContent</IC> ; les fonctions et les lambdas Kotlin ;
                les <IC>data class</IC>. Revoyez ces notions si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
