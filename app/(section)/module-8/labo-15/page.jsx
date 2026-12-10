import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 15 — Tâches depuis une API REST",
    description: "Charger la liste de tâches depuis JSONPlaceholder avec Retrofit et afficher le chargement, le résultat ou une erreur, en classe.",
    keywords: ["laboratoire", "retrofit", "api rest", "jsonplaceholder", "chargement", "erreur", "tests unitaires"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Charger la liste de tâches depuis l'API JSONPlaceholder avec Retrofit, et afficher le chargement,
                le résultat ou une erreur avec un bouton « Réessayer ». Trois tests unitaires sont fournis.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo15-taches-api</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez qu'il
                compile avant de commencer. Les notions utiles sont dans les notes sur
                la <Link href="/module-8/retrofit">consommation d'une API REST avec Retrofit</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo15-taches-api</IC>, et ouvrir
                    <IC>https://jsonplaceholder.typicode.com/todos?userId=1</IC> dans un navigateur pour voir le JSON.
                </li>
                <li>Ajouter la permission <IC>INTERNET</IC> dans <IC>AndroidManifest.xml</IC>.</li>
                <li>
                    Annoter <IC>TachesApi</IC> avec <IC>@GET("todos")</IC> et <IC>@Query("userId")</IC>. Construire Retrofit
                    dans l'objet <IC>Reseau</IC> : l'URL de base, OkHttp avec <IC>HttpLoggingInterceptor</IC>, et le
                    convertisseur <IC>kotlinx.serialization</IC>.
                </li>
                <li>Compléter <IC>TachesRepository.taches()</IC> : l'appel à l'API, puis <IC>versTache()</IC>.</li>
                <li>
                    Compléter <IC>charger()</IC> dans le <IC>ViewModel</IC> : <IC>Succes</IC>, ou <IC>Erreur</IC>
                    pour <IC>IOException</IC> et <IC>HttpException</IC>.
                </li>
                <li>
                    Compléter l'écran : l'indicateur de chargement, avec le <IC>testTag</IC> « chargement », et le message
                    d'erreur avec « Réessayer ». Exécuter <IC>TachesViewModelTest</IC> : les 3 tests doivent être verts.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures, la liste et l'erreur en mode avion, plus une capture des tests verts et le projet
                compressé en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>La liste se charge depuis l'API.</li>
                <li>Les trois états sont affichés : chargement, liste et erreur.</li>
                <li>« Réessayer » relance le chargement, et l'application ne plante pas sans réseau.</li>
                <li>Les 3 tests unitaires passent.</li>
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
