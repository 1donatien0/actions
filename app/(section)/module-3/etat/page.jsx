import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgCompteur from "@/public/img/module-3/compteur-apercu.jpg";
import imgCheckboxSwitch from "@/public/img/module-3/checkbox-switch-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "État et recomposition",
    description: "Comprendre l'état et la recomposition, mémoriser un état avec remember et mutableStateOf, réagir aux événements et gérer une liste d'état.",
    keywords: ["état", "recomposition", "remember", "mutableStateOf", "by", "checkbox", "switch", "mutableStateListOf"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>UI = f(état)</h2>
            <p>
                L'<strong>état</strong> est toute valeur qui peut changer pendant l'utilisation de l'application :
                un compteur, un texte saisi, une case cochée, une liste. Avec Compose, l'interface est une fonction
                de cet état : on décrit l'écran pour une valeur donnée de l'état.
            </p>
            <p>
                Compose observe les objets <IC>State</IC>, mais pas les variables ordinaires. Quand un <IC>State</IC>
                change, Compose réexécute les composables qui le lisent : c'est la <strong>recomposition</strong>.
                Seules les parties concernées de l'écran sont redessinées.
            </p>
            <ColoredBox title="Attention">
                Une fonction composable peut s'exécuter très souvent, et dans n'importe quel ordre. Elle ne doit donc
                pas avoir d'effets de bord : pas d'écriture dans un fichier, pas de modification d'une variable
                globale, pas d'appel réseau.
            </ColoredBox>
        </section>

        <section>
            <h2>Le piège de la variable ordinaire</h2>
            <p>
                Dans l'exemple suivant, <IC>compteur</IC> est une variable ordinaire. Elle est remise à 0 à chaque
                recomposition, et sa modification ne déclenche aucune recomposition. L'écran affiche donc toujours 0.
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun CompteurFaux() {
    var compteur = 0                 // ❌ pas un état
    Button(onClick = { compteur++ }) {
        Text("Clics : $compteur")    // affiche toujours 0
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Un compteur qui fonctionne</h2>
            <ul>
                <li><IC>mutableStateOf</IC> crée un état observable par Compose.</li>
                <li><IC>remember</IC> le conserve d'une recomposition à l'autre.</li>
                <li>Avec la délégation <IC>by</IC>, on lit et on écrit <IC>compteur</IC> directement, sans <IC>.value</IC>.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun Compteur() {
    var compteur by remember { mutableStateOf(0) }
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(
            "Clics : $compteur",
            style = MaterialTheme.typography.headlineMedium
        )
        Row {
            Button(onClick = { compteur-- }) { Text("−") }
            Spacer(Modifier.width(8.dp))
            Button(onClick = { compteur++ }) { Text("+") }
        }
    }
}`
}</CodeBlock>
            <ColoredBox title="Les imports">
                La délégation <IC>by</IC> demande deux imports : <IC>androidx.compose.runtime.getValue</IC> et
                <IC>androidx.compose.runtime.setValue</IC>. Si Android Studio souligne <IC>by</IC> en rouge,
                c'est presque toujours qu'il en manque un.
            </ColoredBox>
            <Figure
                src={imgCompteur}
                alt="Aperçu du composable Compteur : le texte « Clics : 3 » en grand, puis deux boutons arrondis, « − » et « + »."
                caption="Le compteur dans l'aperçu, en mode interactif, après trois clics sur « + »."
                source="Android Studio, projet d'exemple du cours"
                width="24rem" />
        </section>

        <section>
            <h2>Checkbox, Switch et if</h2>
            <p>
                Les contrôles Material ne gardent rien eux-mêmes : ils reçoivent l'état et un callback.
                Pour une <IC>Checkbox</IC> ou un <IC>Switch</IC>, ce sont <IC>checked</IC> et <IC>onCheckedChange</IC>.
                Un simple <IC>if</IC> dans un composable affiche ou masque un élément selon l'état.
            </p>
            <CodeBlock language="kotlin">{
`var terminee by remember { mutableStateOf(false) }
var details by remember { mutableStateOf(false) }

Row(verticalAlignment = Alignment.CenterVertically) {
    Checkbox(checked = terminee, onCheckedChange = { terminee = it })
    Text("Réviser l'état", Modifier.weight(1f))
    Switch(checked = details, onCheckedChange = { details = it })
}

if (details) {
    Text("Échéance : vendredi")
}`
}</CodeBlock>
            <Figure
                src={imgCheckboxSwitch}
                alt="Aperçu : une case cochée, le texte « Réviser l'état » et un Switch activé à droite. En dessous, le texte « Échéance : vendredi » est apparu."
                caption="La case cochée et le Switch activé : le if affiche l'échéance."
                source="Android Studio, projet d'exemple du cours"
                width="36rem" />
        </section>

        <section>
            <h2>Les listes d'état : mutableStateListOf</h2>
            <p>
                <IC>mutableStateListOf</IC> crée une liste observée par Compose : <IC>add</IC>, <IC>remove</IC> et
                l'affectation d'un élément déclenchent la recomposition. Pour modifier un élément qui est une
                <IC>data class</IC>, on le remplace par une copie modifiée avec <IC>copy()</IC>.
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun ListeTaches() {
    val taches = remember {
        mutableStateListOf(
            Tache(1, "Lire le chapitre 3"),
            Tache(2, "Faire le labo 5")
        )
    }

    fun basculer(t: Tache) {
        val i = taches.indexOf(t)
        taches[i] = t.copy(terminee = !t.terminee)
    }

    Column {
        taches.forEach { t ->
            LigneTache(t, onBasculer = { basculer(t) })
        }
    }
}`
}</CodeBlock>
            <ColoredBox title="À retenir">
                Une <IC>List</IC> ordinaire placée dans un <IC>mutableStateOf</IC> n'est pas observée élément par élément :
                il faut la remplacer en entier pour que l'écran se mette à jour. Avec <IC>mutableStateListOf</IC>,
                chaque modification de la liste est vue par Compose.
            </ColoredBox>
        </section>
    </>
}
