import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Programme, déroulement et objectifs de la séance sur le réseau : API REST avec Retrofit, recherche et images avec Coil.",
    keywords: ["réseau", "api rest", "retrofit", "coil", "introduction", "objectifs"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 8 ouvre le troisième mois du cours. Les données ne viennent plus seulement de l'appareil :
                l'application les demande à un serveur, sur Internet. La séance se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Consommer une API REST avec Retrofit</strong> : API REST et JSON, Retrofit,
                    <IC>kotlinx.serialization</IC>, puis les états de l'écran.
                </li>
                <li>
                    <strong>Recherche et images avec Coil</strong> : une vraie API, les noms JSON différents,
                    les images réseau, puis l'observation du réseau.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 15 se fait en classe, le laboratoire 16 à la maison.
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
                        <td>Rappel et questions sur le module 7 et ses laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Consommer une API REST avec Retrofit, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — Recherche et images avec Coil, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 15 en classe : tâches depuis une API REST, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 16, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>décrire une requête HTTP, une réponse JSON et les codes de statut ;</li>
                <li>déclarer une API avec Retrofit (<IC>@GET</IC>, <IC>@Query</IC>) ;</li>
                <li>convertir le JSON avec <IC>kotlinx.serialization</IC> et un DTO ;</li>
                <li>interroger une API publique avec plusieurs paramètres ;</li>
                <li>associer des noms JSON aux propriétés Kotlin avec <IC>@SerialName</IC> ;</li>
                <li>afficher des images réseau avec Coil, avec une image d'attente et une image d'erreur.</li>
            </ul>
            <ColoredBox title="Rappel du module 7">
                Le dépôt et le <IC>ViewModel</IC> ; <IC>viewModelScope.launch</IC> ; les fonctions <IC>suspend</IC>.
                Revoyez ces notions si elles ne sont pas encore claires.
            </ColoredBox>
        </section>
    </>
}
