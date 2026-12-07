import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur l'état et les interactions dans Jetpack Compose.",
    keywords: ["compose", "état", "introduction", "objectifs", "interactions"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 3 tient en une séance de 3 heures, la troisième semaine. Jusqu'ici, vos écrans étaient
                statiques : ils affichaient des données sans réagir. Ce module les rend interactifs.
                La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>État et recomposition</strong> : ce qu'est l'état, <IC>remember</IC> et
                    <IC>mutableStateOf</IC>, les événements, puis les listes d'état.
                </li>
                <li>
                    <strong>Saisie, remontée d'état et rotation</strong> : saisir du texte, remonter l'état,
                    survivre à la rotation et valider un formulaire.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 5 se fait en classe, le laboratoire 6 à la maison.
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
                        <td>Rappel et questions sur le module 2 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — État et recomposition, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Saisie, remontée d'état et rotation, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 5 en classe : tâches interactives, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 6, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>définir l'état d'une interface et la recomposition ;</li>
                <li>mémoriser une valeur avec <IC>remember</IC> et <IC>mutableStateOf</IC> ;</li>
                <li>utiliser la délégation <IC>by</IC> pour lire et écrire l'état ;</li>
                <li>saisir du texte avec <IC>OutlinedTextField</IC> et choisir le bon clavier ;</li>
                <li>appliquer la remontée d'état (<em>state hoisting</em>) ;</li>
                <li>distinguer un composable avec état d'un composable sans état ;</li>
                <li>modifier une liste d'état avec <IC>mutableStateListOf</IC> et <IC>copy()</IC> ;</li>
                <li>conserver une saisie à la rotation avec <IC>rememberSaveable</IC> ;</li>
                <li>afficher une erreur de saisie avec <IC>isError</IC> et <IC>supportingText</IC>.</li>
            </ul>
            <ColoredBox title="Rappel du module 2">
                Les composables et les modificateurs ; <IC>Column</IC>, <IC>Row</IC> et <IC>Box</IC> ;
                les ressources de <IC>strings.xml</IC>. Revoyez ces notions si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
