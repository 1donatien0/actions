import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";
import Kbd from "@/components/KeyboardKey";

import imgValidation from "@/public/img/module-3/validation-annee-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Saisie, remontée d'état et rotation",
    description: "Saisir du texte avec OutlinedTextField, appliquer la remontée d'état, survivre à la rotation avec rememberSaveable et valider un formulaire.",
    keywords: ["OutlinedTextField", "keyboardOptions", "state hoisting", "remontée d'état", "rememberSaveable", "rotation", "validation", "isError"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>OutlinedTextField</h2>
            <p>
                Un champ de saisie est <strong>contrôlé par l'état</strong> : <IC>value</IC> lui donne le texte à afficher,
                et <IC>onValueChange</IC> reçoit chaque modification, qu'on range dans l'état.
            </p>
            <ul>
                <li><IC>label</IC> décrit le champ ; TalkBack le lit aussi aux personnes qui utilisent un lecteur d'écran.</li>
                <li><IC>keyboardOptions</IC> choisit le clavier adapté : nombre, courriel, téléphone…</li>
                <li><IC>singleLine</IC> limite le champ à une seule ligne.</li>
            </ul>
            <CodeBlock language="kotlin">{
`var titre by remember { mutableStateOf("") }
var pages by remember { mutableStateOf("") }

OutlinedTextField(
    value = titre,
    onValueChange = { titre = it },
    label = { Text("Titre du livre") },
    singleLine = true
)

OutlinedTextField(
    value = pages,
    onValueChange = { pages = it.filter(Char::isDigit) },
    label = { Text("Nombre de pages") },
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)
)`
}</CodeBlock>
        </section>

        <section>
            <h2>Avec état ou sans état ?</h2>
            <p>
                Un composable <strong>avec état</strong> contient son propre <IC>remember</IC>. Il est simple à utiliser,
                mais difficile à réutiliser et à tester, et son parent ne peut pas lire la valeur.
            </p>
            <p>
                Un composable <strong>sans état</strong> reçoit la valeur et le callback en paramètres, par exemple
                <IC>value</IC> et <IC>onValueChange</IC>. L'état est remonté vers le parent, qui le partage avec
                qui en a besoin. Le composable devient réutilisable, testable et facile à prévisualiser.
                C'est le patron recommandé par Google.
            </p>
        </section>

        <section>
            <h2>Appliquer la remontée d'état</h2>
            <p>
                Dans l'exemple suivant, <IC>ChampTitre</IC> ne contient aucun état. C'est le parent,
                <IC>FormulaireLivre</IC>, qui le possède : il peut donc valider la saisie et activer le bouton.
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun ChampTitre(valeur: String, onChange: (String) -> Unit) {
    OutlinedTextField(
        value = valeur,
        onValueChange = onChange,
        label = { Text("Titre") }
    )
}

@Composable
fun FormulaireLivre() {
    var titre by rememberSaveable { mutableStateOf("") }
    Column {
        ChampTitre(titre, onChange = { titre = it })
        Button(onClick = { /* enregistrer */ }, enabled = titre.isNotBlank()) {
            Text("Enregistrer")
        }
    }
}`
}</CodeBlock>
            <ColoredBox title="À retenir">
                Les données descendent, les événements remontent : le parent passe la valeur à l'enfant,
                et l'enfant prévient le parent quand l'utilisateur la modifie.
            </ColoredBox>
        </section>

        <section>
            <h2>Survivre à la rotation</h2>
            <p>
                Une rotation de l'écran, un changement de langue ou de thème <strong>recrée l'activité</strong>.
                Tout ce qui est gardé par <IC>remember</IC> est alors perdu. <IC>rememberSaveable</IC>, lui,
                enregistre la valeur dans le <IC>Bundle</IC> de l'activité, et la retrouve après la recréation.
            </p>
            <p>
                Cela fonctionne directement pour les types simples : <IC>String</IC>, <IC>Int</IC>, <IC>Boolean</IC>…
                Pour une <IC>data class</IC>, il faut l'annoter avec <IC>@Parcelize</IC> ou fournir un <IC>Saver</IC>.
            </p>
            <ColoredBox title="Tester">
                Saisissez du texte dans l'émulateur, puis tournez l'appareil avec <Kbd>Ctrl</Kbd> + <Kbd>←</Kbd> ou
                <Kbd>→</Kbd> (<Kbd>⌘</Kbd> + <Kbd>←</Kbd> ou <Kbd>→</Kbd> sous macOS). Le texte doit toujours être là.
            </ColoredBox>
        </section>

        <section>
            <h2>Valider un formulaire</h2>
            <p>
                <IC>isError</IC> colore le champ en rouge, et <IC>supportingText</IC> explique l'erreur en texte.
                Les deux vont ensemble : la couleur seule ne suffit pas, car certaines personnes ne la distinguent pas.
                Validez après la première saisie, et non avant : un formulaire vide ne doit pas s'afficher en rouge.
            </p>
            <CodeBlock language="kotlin">{
`var annee by rememberSaveable { mutableStateOf("") }
val anneeInvalide = annee.isNotEmpty() &&
    (annee.toIntOrNull() ?: 0) !in 1450..2026

OutlinedTextField(
    value = annee,
    onValueChange = { annee = it },
    label = { Text("Année de publication") },
    isError = anneeInvalide,
    supportingText = {
        if (anneeInvalide) Text("Entrez une année entre 1450 et 2026")
    },
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)
)`
}</CodeBlock>
            <Figure
                src={imgValidation}
                alt="Deux aperçus du champ Année de publication. À gauche, la valeur 1998 : le contour est bleu. À droite, la valeur 1200 : le contour et l'étiquette sont rouges, et le message « Entrez une année entre 1450 et 2026 » s'affiche sous le champ."
                caption="Une année valide, puis une année hors limites. Pour la capture, chaque aperçu commence avec une valeur déjà saisie."
                source="Android Studio, projet d'exemple du cours" />
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>L'interface est une fonction de l'état.</li>
                <li>Une variable ordinaire n'est ni mémorisée ni observée.</li>
                <li><IC>{"remember { mutableStateOf(…) }"}</IC> avec <IC>by</IC> ; <IC>rememberSaveable</IC> pour survivre à la rotation.</li>
                <li><IC>OutlinedTextField</IC> : <IC>value</IC> et <IC>onValueChange</IC>.</li>
                <li><IC>keyboardOptions</IC> : le bon clavier pour chaque champ.</li>
                <li>Remontée d'état : les données descendent, les événements remontent.</li>
            </ul>
        </section>
    </>
}
