import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgPanneauApercu from "@/public/img/module-2/panneau-apercu.jpg";
import imgModeInteractif from "@/public/img/module-2/mode-interactif.jpg";
import imgApercuVersCode from "@/public/img/module-2/apercu-vers-code.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Composables et modificateurs",
    description: "Penser en Compose, écrire des fonctions composables, utiliser Text, Image, Icon et Button, enchaîner des modificateurs et prévisualiser.",
    keywords: ["compose", "composable", "déclaratif", "text", "image", "icon", "button", "modifier", "preview"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Impératif ou déclaratif ?</h2>
            <p>
                Avec les Views en XML, l'approche est <strong>impérative</strong> : on crée les widgets, puis on les
                modifie un à un, avec des appels comme <IC>texte.setText(…)</IC> ou <IC>bouton.setVisibility(…)</IC>.
                Il suffit d'oublier une mise à jour pour que l'écran ne corresponde plus aux données.
            </p>
            <p>
                Avec Compose, l'approche est <strong>déclarative</strong> : on décrit l'écran pour un état donné.
                Quand l'état change, Compose redessine seulement ce qui a changé ; c'est la <strong>recomposition</strong>.
                L'interface reste ainsi toujours cohérente avec les données.
            </p>
        </section>

        <section>
            <h2>Une fonction composable</h2>
            <ul>
                <li>Elle est annotée <IC>@Composable</IC>.</li>
                <li>Elle ne retourne rien : elle <em>émet</em> de l'interface.</li>
                <li>Son nom s'écrit en PascalCase, comme une classe.</li>
                <li>Elle peut appeler d'autres composables.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun CarteProfil(nom: String, programme: String) {
    Column {
        Text(text = nom)
        Text(text = programme)
    }
}

// Utilisation dans setContent
setContent {
    MonAppTheme {
        CarteProfil("Léa Tremblay", "Programmation")
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Text, Image et Icon</h2>
            <ul>
                <li><IC>Text</IC> prend son style dans <IC>MaterialTheme.typography</IC> et ses couleurs dans <IC>MaterialTheme.colorScheme</IC>.</li>
                <li><IC>Image</IC> charge une image des ressources avec <IC>painterResource(R.drawable.…)</IC>.</li>
                <li><IC>Icon</IC> affiche une icône Material, par exemple <IC>Icons.Default.Favorite</IC>.</li>
            </ul>
            <CodeBlock language="kotlin">{
`Text(
    text = "Bibliothèque",
    style = MaterialTheme.typography.headlineMedium,
    color = MaterialTheme.colorScheme.primary
)

Image(
    painter = painterResource(R.drawable.couverture),
    contentDescription = "Couverture du livre"
)

Icon(
    imageVector = Icons.Default.Favorite,
    contentDescription = "Favori"
)`
}</CodeBlock>
            <ColoredBox title="Accessibilité">
                <IC>contentDescription</IC> décrit l'image ou l'icône aux lecteurs d'écran. Elle vaut <IC>null</IC>
                seulement quand l'élément est décoratif, par exemple une icône placée à côté d'un texte qui dit déjà la même chose.
            </ColoredBox>
        </section>

        <section>
            <h2>Les boutons</h2>
            <p>
                Le paramètre <IC>onClick</IC> reçoit une lambda, exécutée à chaque clic. Le contenu du bouton est
                lui-même un composable : un texte, une icône, ou les deux. Material 3 propose plusieurs variantes :
                <IC>Button</IC>, <IC>OutlinedButton</IC>, <IC>TextButton</IC> et <IC>IconButton</IC>.
            </p>
            <CodeBlock language="kotlin">{
`Button(onClick = { Log.d("Demo", "Clic!") }) {
    Text("Emprunter")
}

OutlinedButton(onClick = { /* ... */ }) {
    Icon(Icons.Default.Share, contentDescription = null)
    Spacer(Modifier.width(8.dp))
    Text("Partager")
}

IconButton(onClick = { /* ... */ }) {
    Icon(Icons.Default.Delete, contentDescription = "Supprimer")
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Modifier : une chaîne d'instructions</h2>
            <p>
                Chaque composable accepte un paramètre <IC>modifier</IC>, qui le décore et le positionne.
                Les modificateurs s'enchaînent avec le point, et s'appliquent dans l'ordre :
                un <IC>padding</IC> placé avant ou après <IC>background</IC> ne donne pas le même résultat.
                Les tailles s'expriment en <IC>dp</IC>, et les tailles de texte en <IC>sp</IC>.
            </p>
            <CodeBlock language="kotlin">{
`Text(
    text = "À faire",
    modifier = Modifier
        .padding(8.dp)                       // marge extérieure
        .background(Color(0xFFE3F4EC), RoundedCornerShape(12.dp))
        .padding(16.dp)                      // marge intérieure
        .fillMaxWidth()
)

Image(
    painter = painterResource(R.drawable.photo),
    contentDescription = "Photo de profil",
    modifier = Modifier.size(96.dp).clip(CircleShape)
)`
}</CodeBlock>
            <ColoredBox title="Bonne pratique">
                Offrez à vos propres composables un paramètre <IC>modifier: Modifier = Modifier</IC>, et
                appliquez-le à l'élément racine. Celui qui utilise le composable peut ainsi le placer comme il veut.
            </ColoredBox>
        </section>

        <section>
            <h2>@Preview</h2>
            <p>
                Une fonction annotée <IC>@Preview</IC>, sans paramètre, s'affiche dans l'éditeur sans lancer l'émulateur.
                On peut en écrire plusieurs pour le même composable : thème sombre, grande police, etc.
                Les aperçus ne remplacent pas un test sur l'émulateur.
            </p>
            <CodeBlock language="kotlin">{
`@Preview(showBackground = true)
@Composable
fun CarteProfilPreview() {
    MonAppTheme {
        CarteProfil("Léa Tremblay", "Programmation")
    }
}

@Preview(
    name = "Sombre",
    uiMode = Configuration.UI_MODE_NIGHT_YES
)
@Composable
fun CarteProfilSombrePreview() {
    MonAppTheme { CarteProfil("Léa", "Programmation") }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Le panneau d'aperçu</h2>
            <p>
                Ouvrez un fichier qui contient une fonction <IC>@Preview</IC>, puis choisissez le mode
                <strong> Split</strong>, en haut à droite : le code et l'aperçu s'affichent côte à côte.
                Chaque fonction <IC>@Preview</IC> donne une vignette. Si l'aperçu est périmé, cliquez sur
                <strong> Build &amp; Refresh</strong>.
            </p>
            <Figure
                src={imgPanneauApercu}
                alt="Éditeur d'Android Studio en mode Split. À gauche, le code de CarteProfil et de ses fonctions @Preview ; à droite, deux vignettes : CarteProfilPreview en thème clair, avec « Léa Tremblay » et « Programmation », puis la version Sombre. En haut à droite, le bouton Split est activé."
                caption="Le code à gauche, une vignette par fonction @Preview à droite."
                source="Android Studio, projet d'exemple du cours" />
        </section>

        <section>
            <h2>Le mode interactif</h2>
            <p>
                Survolez une vignette d'aperçu, puis cliquez sur l'icône <strong>Start Interactive Mode</strong>.
                Vous pouvez alors cliquer et saisir du texte directement dans l'aperçu. L'autre icône déploie
                l'aperçu sur l'émulateur.
            </p>
            <Figure
                src={imgModeInteractif}
                alt="Vignette d'aperçu nommée BigText, avec deux icônes en haut à droite. L'infobulle de la première indique Start interactive mode."
                caption="L'icône du mode interactif, au-dessus de la vignette."
                width="36rem" />
        </section>

        <section>
            <h2>De l'aperçu au code</h2>
            <p>
                Cliquez sur un élément dans l'aperçu : Android Studio sélectionne le composable correspondant dans le code.
                C'est pratique pour retrouver le <IC>Text</IC> ou le <IC>Button</IC> à modifier dans un long fichier.
            </p>
            <Figure
                src={imgApercuVersCode}
                alt="Vignette d'aperçu d'un champ de texte avec l'étiquette Label et la valeur Hello ; l'étiquette est encadrée, car elle a été sélectionnée d'un clic."
                caption="Un élément sélectionné dans l'aperçu."
                width="40rem" />
        </section>
    </>
}
