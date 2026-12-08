import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur les listes et Material 3.",
    keywords: ["lazycolumn", "material 3", "introduction", "objectifs", "scaffold"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 4 tient en une séance de 3 heures, la quatrième semaine. Il s'appuie sur le module 3 :
                l'état, <IC>copy()</IC> et les listes observées. Une <IC>Column</IC> suffit pour trois cartes.
                Elle ne suffit plus pour cinquante. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Listes paresseuses</strong> : pourquoi une liste paresseuse, <IC>LazyColumn</IC> et
                    <IC>items</IC>, les clés et les en-têtes collants, puis <IC>LazyRow</IC> et les grilles.
                </li>
                <li>
                    <strong>Scaffold et Material 3</strong> : <IC>Scaffold</IC>, la barre d'application et le
                    bouton flottant, la <IC>Snackbar</IC> et les dialogues, puis le thème Material 3.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 7 se fait en classe, le laboratoire 8 à la maison.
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
                        <td>Rappel et questions sur le module 3 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Listes paresseuses, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Scaffold et Material 3, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 7 en classe : liste de tâches avec LazyColumn, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 8, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>expliquer l'avantage d'une liste paresseuse ;</li>
                <li>afficher une longue liste avec <IC>LazyColumn</IC> et <IC>items</IC>, plutôt qu'une <IC>Column</IC> défilante ;</li>
                <li>donner une clé stable à chaque élément ;</li>
                <li>regrouper des éléments sous un en-tête collant ;</li>
                <li>composer un écran avec <IC>Scaffold</IC>, <IC>TopAppBar</IC> et un bouton flottant ;</li>
                <li>confirmer une suppression avec <IC>AlertDialog</IC> et l'annuler avec une <IC>Snackbar</IC> ;</li>
                <li>n'utiliser que les couleurs du thème, y compris en mode sombre.</li>
            </ul>
            <ColoredBox title="Rappel du module 3">
                <IC>remember</IC>, <IC>mutableStateListOf</IC> et <IC>copy()</IC>. Une case cochée remplace
                l'élément, elle ne le modifie pas sur place. Revoyez ces notions si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
