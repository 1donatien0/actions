import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Bases de Kotlin",
    description: "val et var, gabarits de chaînes, sécurité face au null, fonctions, when, lambdas, classes, data class et collections.",
    keywords: ["kotlin", "val", "var", "null", "when", "lambda", "collections", "data class"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>val, var et gabarits de chaînes</h2>
            <p>
                <IC>val</IC> déclare une valeur non modifiable : c'est le choix par défaut.
                <IC>var</IC> déclare une valeur modifiable, seulement quand elle doit changer.
                Le type est inféré à partir de la valeur, mais on peut aussi l'écrire.
            </p>
            <p>
                Dans une chaîne, <IC>$nom</IC> insère une variable, et <IC>{"${expression}"}</IC> insère le résultat
                d'une expression.
            </p>
            <CodeBlock language="kotlin">{
`val nom = "Gustave"          // String, non modifiable
var note = 75                // Int, modifiable
note += 5
val moyenne: Double = 82.5   // type explicite

println("$nom a obtenu $note")
println("Écart : \${note - moyenne}")`
}</CodeBlock>
        </section>

        <section>
            <h2>Le null en Kotlin</h2>
            <p>
                Par défaut, une variable ne peut pas valoir <IC>null</IC> : l'erreur est détectée à la compilation,
                et non pendant l'exécution. Un type suivi de <IC>?</IC>, comme <IC>String?</IC>, accepte la valeur nulle.
            </p>
            <ul>
                <li><IC>?.</IC> fait l'appel seulement si la valeur n'est pas nulle ; sinon, le résultat est <IC>null</IC>.</li>
                <li><IC>?:</IC>, l'opérateur Elvis, fournit une valeur par défaut.</li>
                <li><IC>let</IC> exécute un bloc seulement si la valeur existe ; dans le bloc, <IC>it</IC> la désigne.</li>
            </ul>
            <CodeBlock language="kotlin">{
`var courriel: String? = null

val longueur = courriel?.length ?: 0      // 0

courriel?.let {
    println("Courriel : $it")
}

// À éviter : plante si courriel est null
// val l = courriel!!.length`
}</CodeBlock>
            <ColoredBox title="Attention">
                L'opérateur <IC>!!</IC> n'est pas accepté dans les laboratoires : il fait planter l'application
                si la valeur est nulle.
            </ColoredBox>
        </section>

        <section>
            <h2>Fonctions et when</h2>
            <p>
                <IC>fun</IC> déclare une fonction. Un paramètre peut avoir une valeur par défaut, et l'appel peut
                nommer ses arguments. Quand le corps tient en une seule expression, on l'écrit après <IC>=</IC>.
            </p>
            <p>
                <IC>when</IC> remplace le <IC>switch</IC> de Java ou de C#. C'est une expression : elle retourne une valeur,
                et chaque branche peut tester un intervalle avec <IC>in</IC>.
            </p>
            <CodeBlock language="kotlin">{
`fun saluer(nom: String, poli: Boolean = true): String =
    if (poli) "Bonjour $nom" else "Salut $nom"

fun mention(note: Int): String = when (note) {
    in 90..100 -> "A"
    in 80..89 -> "B"
    in 70..79 -> "C"
    in 60..69 -> "D"
    else -> "E"
}

saluer("Léa")                       // Bonjour Léa
saluer(nom = "Léa", poli = false)   // Salut Léa`
}</CodeBlock>
        </section>

        <section>
            <h2>Les lambdas</h2>
            <p>
                Une lambda est une fonction sans nom, écrite entre accolades. Quand elle a un seul paramètre,
                <IC>it</IC> le désigne. Une fonction peut recevoir une lambda en paramètre ; si c'est le dernier,
                la lambda s'écrit après les parenthèses.
            </p>
            <CodeBlock language="kotlin">{
`val carre = { x: Int -> x * x }
println(carre(4))            // 16

fun appliquer(n: Int, operation: (Int) -> Int) = operation(n)
appliquer(5) { it + 1 }      // 6

// Plus tard, avec Compose :
// Button(onClick = { compteur++ }) { Text("+1") }`
}</CodeBlock>
            <p>
                En Compose, les événements sont des lambdas, par exemple <IC>{"onClick = { … }"}</IC>.
                Vous en écrirez dès le module 3.
            </p>
        </section>

        <section>
            <h2>Classes et data class</h2>
            <p>
                Le constructeur primaire, écrit après le nom de la classe, déclare directement les propriétés.
                Une <IC>data class</IC> génère en plus <IC>equals</IC>, <IC>toString</IC> et <IC>copy</IC> :
                c'est la façon de modéliser les données de l'application, comme une tâche ou un livre.
            </p>
            <CodeBlock language="kotlin">{
`class Compte(val numero: Int, var solde: Double) {
    fun deposer(montant: Double) {
        require(montant > 0) { "Montant invalide" }
        solde += montant
    }
}

data class Tache(
    val id: Int,
    val titre: String,
    val terminee: Boolean = false
)

val t = Tache(1, "Réviser Kotlin")
val faite = t.copy(terminee = true)`
}</CodeBlock>
            <p>
                <IC>copy()</IC> crée une variante sans modifier l'original. Ce réflexe servira beaucoup avec l'état
                en Compose.
            </p>
        </section>

        <section>
            <h2>Les collections</h2>
            <p>
                <IC>listOf</IC> crée une liste non modifiable, et <IC>mutableListOf</IC> une liste modifiable.
                Sur une liste, préférez les fonctions de collection à une boucle écrite à la main :
            </p>
            <ul>
                <li><IC>filter</IC> garde les éléments qui respectent une condition ;</li>
                <li><IC>map</IC> transforme chaque élément ;</li>
                <li><IC>sumOf</IC>, <IC>count</IC>, <IC>any</IC> et <IC>average</IC> résument une liste ;</li>
                <li><IC>groupingBy</IC> regroupe les éléments selon une clé, par exemple pour les compter.</li>
            </ul>
            <CodeBlock language="kotlin">{
`val taches = listOf(
    Tache(1, "Réviser Kotlin", terminee = true),
    Tache(2, "Installer l'émulateur"),
    Tache(3, "Faire le labo 2")
)

val aFaire = taches.filter { !it.terminee }
val titres = taches.map { it.titre.uppercase() }
val nbFaites = taches.count { it.terminee }      // 1

val notes = listOf(72, 85, 91)
val moyenne = notes.average()                    // 82.67`
}</CodeBlock>
            <ColoredBox title="À retenir">
                Le laboratoire 2 demande neuf fonctions dans <IC>Exercices.kt</IC>.
                Les tests du projet vérifient votre code : ne les modifiez pas.
            </ColoredBox>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>Android : un noyau Linux, l'ART et une application par processus.</li>
                <li>Kotlin et Jetpack Compose : la façon moderne de développer pour Android.</li>
                <li>Android Studio : le SDK, le Device Manager et l'émulateur.</li>
                <li><IC>val</IC> par défaut, <IC>var</IC> seulement si la valeur change.</li>
                <li>Types optionnels : <IC>?</IC>, <IC>?.</IC>, <IC>?:</IC> et <IC>let</IC> ; jamais <IC>!!</IC>.</li>
                <li>Fonctions à expression unique, <IC>when</IC>, lambdas et fonctions de collection.</li>
            </ul>
        </section>
    </>
}
