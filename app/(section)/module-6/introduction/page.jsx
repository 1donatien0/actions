import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur l'architecture MVVM : ViewModel, état de l'écran, flux unidirectionnel et dépôt.",
    keywords: ["mvvm", "viewmodel", "architecture", "introduction", "objectifs"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 6 sépare l'affichage de la logique. Jusqu'ici, l'état vivait dans les composables,
                avec <IC>remember</IC>. Il passe maintenant dans un <IC>ViewModel</IC>, qui survit à la rotation
                et se teste sans interface. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>ViewModel et état de l'écran</strong> : pourquoi une architecture, le <IC>ViewModel</IC>,
                    <IC>StateFlow</IC> et <IC>UiState</IC>, puis le lien avec Compose.
                </li>
                <li>
                    <strong>Flux unidirectionnel et dépôt</strong> : le flux unidirectionnel, le dépôt
                    (<em>repository</em>), la combinaison de flux, puis la fabrique et les coroutines.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 11 se fait en classe, le laboratoire 12 à la maison.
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
                        <td>Rappel et questions sur le module 5 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — ViewModel et état de l'écran, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Flux unidirectionnel et dépôt, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 11 en classe : liste de tâches avec ViewModel, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 12, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>expliquer le rôle de la couche UI, du <IC>ViewModel</IC> et de la couche de données ;</li>
                <li>créer un <IC>ViewModel</IC> qui garde l'état de l'écran ;</li>
                <li>exposer l'état avec un <IC>StateFlow</IC> et une <IC>data class</IC> <IC>UiState</IC> ;</li>
                <li>appliquer le flux de données unidirectionnel (UDF) ;</li>
                <li>isoler l'accès aux données dans un dépôt ;</li>
                <li>calculer l'état de l'écran avec <IC>combine</IC> et <IC>stateIn</IC>.</li>
            </ul>
            <ColoredBox title="Rappel du module 3">
                <IC>remember</IC> et <IC>rememberSaveable</IC> ; la remontée d'état ; les composables sans état.
                Le <IC>ViewModel</IC> prolonge directement ces notions : revoyez-les si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
