import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la dernière séance : tester une application, puis la préparer pour la publication sur Google Play.",
    keywords: ["tests", "publication", "google play", "introduction", "objectifs"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 10 est le dernier du cours. Il ferme la boucle : une application qui fonctionne doit le rester
                quand on la modifie, et doit pouvoir être publiée. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Tester une application</strong> : pourquoi tester, les tests unitaires, les coroutines en test,
                    puis les tests d'interface.
                </li>
                <li>
                    <strong>Préparer la publication</strong> : les variantes debug et release, l'identité de l'application,
                    la réduction et la signature, puis Google Play.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 19 se fait en classe, le laboratoire 20 à la maison.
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
                        <td>Rappel et questions sur le module 9 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Tester une application, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Préparer la publication, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 19 en classe : tester l'application des tâches, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 20, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>expliquer la pyramide des tests et le rôle de chaque niveau ;</li>
                <li>écrire un test unitaire selon le modèle Arrange, Act, Assert ;</li>
                <li>remplacer une dépendance par une fausse implémentation ;</li>
                <li>distinguer les variantes debug et release ;</li>
                <li>fixer l'<IC>applicationId</IC>, le <IC>versionCode</IC> et le <IC>versionName</IC> ;</li>
                <li>activer R8 et la réduction des ressources.</li>
            </ul>
            <ColoredBox title="Déjà vu">
                Les tests JUnit (laboratoires 2, 11 et 12) ; le <IC>ViewModel</IC> et le dépôt (module 6) ;
                Robolectric (laboratoire 17). Ce module les réunit.
            </ColoredBox>
        </section>
    </>
}
