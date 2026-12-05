import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Introduction au module",
    description: "Présentation du cours Android avec Kotlin et Jetpack Compose, de la séance du module 1, de ses objectifs et du livre de référence.",
    keywords: ["kotlin", "jetpack compose", "introduction", "plan de cours", "android", "objectifs"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Un cours d'applications natives</h2>
            <p>
                Android est le système installé sur la plupart des téléphones. Dans ce cours, vous écrivez des
                applications natives : elles s'installent sur l'appareil et utilisent Kotlin, le langage recommandé
                par Google.
            </p>
            <p>
                Les écrans sont construits avec <strong>Jetpack Compose</strong> et <strong>Material 3</strong>.
                Une interface se décrit en Kotlin, avec des fonctions comme <strong>Text</strong>, <strong>Column</strong> et <strong>Button</strong>.
                Les interfaces en XML ne font pas partie des laboratoires.
            </p>
        </section>

        <section>
            <h2>Au programme de la séance</h2>
            <p>
                Le module 1 tient en une séance de 3 heures, la première semaine. Il se divise en trois parties.
            </p>
            <ol>
                <li>
                    <strong>Environnement et premier projet</strong> : le développement Android, l'installation
                    d'Android Studio, un premier projet Compose, puis l'exécution et le débogage.
                </li>
                <li>
                    <strong>L'essentiel du langage Kotlin</strong> : les variables et les types, le null,
                    les fonctions et les lambdas, les classes et les collections.
                </li>
                <li>
                    <strong>Laboratoires</strong> : le laboratoire 1 se fait en classe, le laboratoire 2 à la maison.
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
                        <td>Accueil et présentation : plan de cours, outils, fonctionnement des laboratoires</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>0 h 10 – 1 h 00</td>
                        <td>Partie 1 — Environnement et premier projet, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>1 h 00 – 1 h 10</td>
                        <td>Pause</td>
                        <td>10 min</td>
                    </tr>
                    <tr>
                        <td>1 h 10 – 2 h 00</td>
                        <td>Partie 2 — L'essentiel du langage Kotlin, avec démonstrations dans Android Studio</td>
                        <td>50 min</td>
                    </tr>
                    <tr>
                        <td>2 h 00 – 2 h 45</td>
                        <td>Laboratoire 1 en classe : installation et premier projet, avec accompagnement individuel</td>
                        <td>45 min</td>
                    </tr>
                    <tr>
                        <td>2 h 45 – 3 h 00</td>
                        <td>Bilan et présentation du laboratoire 2, à faire à la maison</td>
                        <td>15 min</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Objectifs du module</h2>
            <p>À la fin de la séance, vous serez capable de :</p>
            <ul>
                <li>décrire l'écosystème Android et le rôle de Kotlin et de Jetpack Compose ;</li>
                <li>installer et configurer Android Studio, le SDK et un appareil virtuel ;</li>
                <li>créer un projet à partir du gabarit <strong>Empty Activity</strong> ;</li>
                <li>déclarer des variables avec <IC>val</IC> et <IC>var</IC> et profiter de l'inférence de type ;</li>
                <li>manipuler des types optionnels avec <IC>?.</IC>, <IC>?:</IC> et <IC>let</IC> ;</li>
                <li>écrire des fonctions, des expressions <IC>when</IC> et des lambdas.</li>
            </ul>
            <ColoredBox title="Ce qu'il faut déjà savoir">
                Les variables, les conditions et les boucles ; les classes et les objets, en Java ou en C# ;
                l'utilisation d'un IDE et d'un débogueur. Ce sont les acquis du cours de programmation orientée objet.
            </ColoredBox>
        </section>

        <section>
            <h2>Android en bref</h2>
            <p>
                Android est le système d'exploitation mobile le plus utilisé au monde. Il repose sur un noyau Linux,
                et les applications s'exécutent dans l'<strong>Android Runtime</strong> (ART).
                Chaque application tourne dans son propre processus, isolé des autres.
            </p>
            <p>
                Les applications se publient sur Google Play, ou se distribuent sous forme de fichier APK.
                Le système contrôle leur cycle de vie : il peut arrêter une application à tout moment, par exemple
                pour libérer de la mémoire. Il faudra en tenir compte dans les prochains modules.
            </p>
            <p>Trois outils forment le trio du cours :</p>
            <ul>
                <li><strong>Kotlin</strong> : le langage recommandé par Google depuis 2019 ;</li>
                <li><strong>Jetpack Compose</strong> : la façon moderne de construire les interfaces ;</li>
                <li><strong>Android Studio</strong> : l'environnement de développement officiel.</li>
            </ul>
        </section>

        <section>
            <h2>Views (XML) ou Jetpack Compose ?</h2>
            <p>
                L'approche historique sépare l'interface et la logique. La mise en page est écrite dans un fichier XML,
                et le code Kotlin modifie les widgets à la main, avec <IC>findViewById</IC> ou la liaison de vue.
                On la rencontre encore dans beaucoup de projets existants.
            </p>
            <p>
                Jetpack Compose, recommandé par Google, est <strong>déclaratif</strong> : l'interface est décrite par
                des fonctions Kotlin, et l'écran se met à jour seul quand l'état change. Le code est plus court,
                et l'aperçu s'affiche directement dans l'éditeur. C'est l'approche utilisée dans tout le cours.
            </p>
        </section>

        <section>
            <h2>Le rythme des dix modules</h2>
            <p>
                Chaque module tient en une séance de 3 heures. Le laboratoire impair se fait en classe.
                Le laboratoire pair se termine à la maison, avant la séance suivante.
            </p>
            <p>
                Le module 1 est une introduction : il n'est pas repris dans un examen.
                L'examen 1 porte sur les modules 2 à 4, l'examen 2 sur les modules 5 à 7,
                et l'examen 3 sur les modules 8 à 10.
            </p>
            <ColoredBox title="À retenir">
                Ouvrez Android Studio en même temps que les notes. Quand une manipulation est décrite,
                faites-la tout de suite sur votre ordinateur.
            </ColoredBox>
        </section>

        <section>
            <h2>Livre de référence</h2>
            <p>
                Le livre du cours est <em>Android Studio Meerkat Essentials – Kotlin Edition</em> de Neil Smyth
                (Payload Media, 2025). Il sert à revoir une notion après la séance. Chaque module indique
                ce qu'il faut avoir pratiqué, pas une liste de chapitres à recopier.
            </p>
            <p>
                Les captures d'écran et les schémas des notes proviennent de developer.android.com,
                sous licence CC BY 2.5.
            </p>
        </section>
    </>
}
