import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 20 — Préparer la publication",
    description: "Préparer l'application Bibliothèque pour Google Play : identité, R8, signature avec keystore.properties et Android App Bundle signé, à la maison.",
    keywords: ["laboratoire", "publication", "applicationId", "R8", "keystore", "app bundle", "apk analyzer"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Préparer l'application Bibliothèque du laboratoire 16 pour Google Play : son identité, R8, la signature
                avec <IC>keystore.properties</IC>, et un Android App Bundle signé.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo20-publication</IC>. Les notions utiles sont dans les notes sur
                la <Link href="/module-10/publication">préparation de la publication</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo20-publication</IC>, qui reprend l'application du laboratoire 16.</li>
                <li>
                    Dans <IC>app/build.gradle.kts</IC> : <IC>applicationId = "ca.collegelacite.bibliotheque"</IC> et
                    <IC>versionName = "1.0.0"</IC>.
                </li>
                <li>
                    Activer <IC>isMinifyEnabled</IC> et <IC>isShrinkResources</IC>, puis ajouter une règle <IC>-keep</IC>
                    pour les DTO dans <IC>proguard-rules.pro</IC>.
                </li>
                <li>
                    Créer la clé avec <strong>Build › Generate Signed App Bundle</strong>, dans un fichier <IC>.jks</IC>
                    placé hors du projet.
                </li>
                <li>
                    Créer <IC>keystore.properties</IC> et le <IC>signingConfig</IC> release ; ajouter
                    <IC>keystore.properties</IC> et <IC>*.jks</IC> au <IC>.gitignore</IC>.
                </li>
                <li>
                    Produire <IC>app-release.aab</IC> avec <IC>./gradlew bundleRelease</IC>, l'ouvrir avec
                    <strong> Analyze APK</strong>, et tester la version release sur l'émulateur.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Une capture de l'APK Analyzer et une de l'application release, plus le projet compressé en ZIP,
                <strong> sans la clé ni le fichier keystore.properties</strong>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Le bundle release signé est produit.</li>
                <li>R8 est activé, et l'application release fonctionne : la recherche donne des résultats.</li>
                <li>Aucun secret ne se trouve dans le projet remis.</li>
                <li>L'<IC>applicationId</IC> et les versions sont corrects.</li>
            </ul>
        </section>

        <section>
            <h2>Barème</h2>
            <p>
                Le laboratoire est noté sur 20 points : fonctionnalité 10, qualité du code 4,
                accessibilité et bonnes pratiques 4, remise 2.
            </p>
        </section>

        <section>
            <h2>Prochaine séance</h2>
            <p>
                La séance suivante est consacrée à l'examen 3, qui porte sur les modules 8, 9 et 10, et aux présentations
                de fin de session. Révisez les laboratoires 15 à 20, et préparez la présentation de votre projet.
            </p>
        </section>
    </>
}
