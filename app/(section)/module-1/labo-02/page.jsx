import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgLancerTests from "@/public/img/module-1/lancer-tests.jpg";
import imgResultatsTests from "@/public/img/module-1/resultats-tests.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 2 — Exercices Kotlin",
    description: "Compléter neuf fonctions Kotlin et obtenir huit tests verts, à la maison.",
    keywords: ["laboratoire", "kotlin", "tests", "tests unitaires", "collections", "null"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Pratiquer <IC>when</IC>, le null, les fonctions, les lambdas, les <IC>data class</IC> et
                les collections. Des tests unitaires fournis vérifient vos réponses : tous doivent passer.
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo02-kotlin</IC>.
            </p>
            <p>
                Les notions utiles sont dans les notes sur les <Link href="/module-1/bases-kotlin">bases de Kotlin</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo02-kotlin</IC>. Le fichier <IC>Exercices.kt</IC> contient neuf fonctions marquées TODO.</li>
                <li>
                    Compléter <IC>mention</IC>, <IC>moyenne</IC>, <IC>estPremier</IC>, <IC>premiersJusqua</IC>,
                    <IC>estPalindrome</IC>, <IC>initiales</IC>, <IC>longueurOuZero</IC>, <IC>tachesRestantes</IC> et
                    <IC>compterParPriorite</IC>.
                </li>
                <li>Préférer <IC>filter</IC>, <IC>map</IC>, <IC>count</IC> et <IC>groupingBy</IC> à une boucle, quand c'est possible.</li>
                <li>
                    Exécuter <IC>ExercicesTest.kt</IC> par un clic droit, puis <strong>Run</strong>.
                    Les 8 tests doivent être verts. Ne modifiez pas les tests.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Une capture des tests verts, plus le projet compressé en ZIP, sans le dossier <IC>build</IC>,
                déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Exécuter les tests unitaires</h2>
            <p>
                Ouvrez <IC>ExercicesTest.kt</IC>, dans <strong>app › kotlin+java</strong>, sous le paquet marqué
                <strong> (test)</strong>. Cliquez sur la flèche verte dans la marge, à côté du nom de la classe,
                puis choisissez <strong>Run › ExercicesTest</strong>. Chaque test a aussi sa propre flèche :
                vous pouvez en lancer un seul.
            </p>
            <Figure
                src={imgLancerTests}
                alt="Menu ouvert depuis la flèche verte de la marge de ExercicesTest.kt : Run, Debug, Run with Coverage et Modify Run Configuration. Le sous-menu de Run propose ExercicesTest."
                caption="Le menu de la flèche verte, dans la marge de la classe de test."
                source="Capture d'écran d'Android Studio, solution du laboratoire 2"
                width="44rem" />
        </section>

        <section>
            <h2>Lire les résultats des tests</h2>
            <p>
                La fenêtre <strong>Run</strong> s'ouvre en bas. Une coche verte indique un test réussi, une croix
                rouge un échec. Cliquez sur un test en échec pour voir la valeur attendue et la valeur obtenue.
                Corrigez votre fonction, puis relancez les tests avec le bouton ⟳.
            </p>
            <Figure
                src={imgResultatsTests}
                alt="La fenêtre Run d'Android Studio après l'exécution de ExercicesTest : le bandeau indique 8 tests passed et chacun des huit tests a une coche verte."
                caption="La fenêtre Run après l'exécution des tests : les huit tests sont verts."
                source="Capture d'écran d'Android Studio, solution du laboratoire 2"
                width="44rem" />
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les 8 tests unitaires passent.</li>
                <li>Le code utilise <IC>when</IC> et les fonctions de collection.</li>
                <li>Le null est traité avec <IC>?.</IC> et <IC>?:</IC>, jamais avec <IC>!!</IC>.</li>
                <li>Les tests n'ont pas été modifiés.</li>
            </ul>
        </section>

        <section>
            <h2>Prochaine séance</h2>
            <p>
                Le module 2 porte sur les fondements de Jetpack Compose : les fonctions composables, les modificateurs,
                les mises en page et les ressources. Remettez le laboratoire 2 avant le début de la séance.
            </p>
        </section>
    </>
}
