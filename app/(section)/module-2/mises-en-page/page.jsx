import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgTaillesEcran from "@/public/img/module-2/apercu-tailles-ecran.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Mises en page et ressources",
    description: "Disposer les éléments avec Column, Row et Box, répartir l'espace avec weight, faire défiler, utiliser les ressources et assembler un écran complet.",
    keywords: ["column", "row", "box", "spacer", "arrangement", "alignment", "weight", "strings.xml", "stringResource"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Les trois conteneurs</h2>
            <p>
                <IC>Column</IC> empile ses enfants verticalement, et <IC>Row</IC> les place côte à côte.
                Chacun a un axe principal, celui dans lequel les enfants se suivent, et un axe secondaire :
            </p>
            <ul>
                <li>
                    <IC>verticalArrangement</IC> (pour une <IC>Column</IC>) ou <IC>horizontalArrangement</IC>
                    (pour une <IC>Row</IC>) répartit les enfants sur l'axe principal ;
                </li>
                <li>
                    <IC>horizontalAlignment</IC> (pour une <IC>Column</IC>) ou <IC>verticalAlignment</IC>
                    (pour une <IC>Row</IC>) les aligne sur l'axe secondaire.
                </li>
            </ul>
            <p>
                <IC>Box</IC> superpose ses enfants : le dernier est dessiné par-dessus les autres.
                On les positionne avec <IC>contentAlignment</IC>, pour tous les enfants, ou avec <IC>Modifier.align</IC>,
                pour un seul. C'est utile pour un badge sur une image ou un texte sur un fond.
            </p>
        </section>

        <section>
            <h2>Column, Row et Spacer</h2>
            <p>
                <IC>Arrangement.spacedBy</IC> met un espace régulier entre tous les enfants, alors qu'un <IC>Spacer</IC>
                ajoute un espace ponctuel à un endroit précis. Dans une <IC>Row</IC>, <IC>Alignment.CenterVertically</IC>
                centre les enfants verticalement, par exemple une icône et son texte.
            </p>
            <CodeBlock language="kotlin">{
`Column(
    modifier = Modifier.padding(16.dp),
    verticalArrangement = Arrangement.spacedBy(8.dp)
) {
    Text("Le Petit Prince", style = MaterialTheme.typography.titleLarge)
    Row(verticalAlignment = Alignment.CenterVertically) {
        Icon(Icons.Default.Person, contentDescription = null)
        Spacer(Modifier.width(8.dp))
        Text("Antoine de Saint-Exupéry")
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Répartir l'espace et faire défiler</h2>
            <p>
                Dans une <IC>Row</IC> ou une <IC>Column</IC>, <IC>Modifier.weight(1f)</IC> donne à l'enfant tout l'espace
                restant. Avec deux poids, <IC>1f</IC> et <IC>2f</IC>, le premier enfant prend un tiers de l'espace
                et le second deux tiers.
            </p>
            <p>
                <IC>verticalScroll</IC> rend une <IC>Column</IC> défilante, quand son contenu est plus haut que l'écran.
                Pour une longue liste d'éléments, on utilisera plutôt une <IC>LazyColumn</IC>, au module 4.
            </p>
            <CodeBlock language="kotlin">{
`Row(modifier = Modifier.fillMaxWidth()) {
    Text("Titre", modifier = Modifier.weight(1f))
    Text("12,99 $")
}

Column(
    modifier = Modifier
        .fillMaxSize()
        .verticalScroll(rememberScrollState())
) {
    // contenu plus haut que l'écran
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Les ressources</h2>
            <p>
                Les textes ne sont pas codés en dur : ils vont dans <IC>res/values/strings.xml</IC>, et un composable
                les lit avec <IC>stringResource(R.string.…)</IC>. Une chaîne peut recevoir des paramètres, comme
                <IC>%1$d</IC> pour un nombre entier. La traduction devient simple : il suffit d'ajouter un fichier
                <IC>values-en/strings.xml</IC>.
            </p>
            <CodeBlock language="xml">{
`<!-- res/values/strings.xml -->
<resources>
    <string name="app_name">Bibliothèque</string>
    <string name="emprunter">Emprunter</string>
    <string name="pages">%1$d pages</string>
</resources>`
}</CodeBlock>
            <CodeBlock language="kotlin">{
`// Dans un composable
Text(stringResource(R.string.emprunter))
Text(stringResource(R.string.pages, livre.pages))`
}</CodeBlock>
            <ColoredBox title="Attention">
                Les images vont dans <IC>res/drawable</IC>. Leur nom de fichier s'écrit en minuscules,
                sans espaces ni accents : <IC>couverture_petit_prince.jpg</IC>, et non <IC>Couverture Petit-Prince.jpg</IC>.
            </ColoredBox>
        </section>

        <section>
            <h2>Un écran complet : la fiche de livre</h2>
            <p>
                Un écran se découpe en petits composables, qui reçoivent chacun leurs données en paramètres.
                Les composables réutilisables vont dans un fichier séparé. L'écran principal ne fait plus qu'assembler
                les morceaux :
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun FicheLivre(livre: Livre, modifier: Modifier = Modifier) {
    Column(modifier.padding(16.dp)) {
        Image(
            painter = painterResource(livre.couverture),
            contentDescription = stringResource(R.string.couverture_de, livre.titre),
            modifier = Modifier.fillMaxWidth().height(220.dp)
        )
        Spacer(Modifier.height(16.dp))
        EnteteLivre(livre)
        Resume(livre.resume)
        BoutonsActions()
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Tester plusieurs tailles d'écran</h2>
            <p>
                Ajoutez <IC>@PreviewScreenSizes</IC> sur une fonction d'aperçu : Android Studio affiche l'écran sur
                un téléphone, un pliable, une tablette et un ordinateur. <IC>@PreviewFontScale</IC> fait la même chose
                avec les grandes polices. Vérifiez que rien n'est coupé et que l'écran défile.
            </p>
            <Figure
                src={imgTaillesEcran}
                alt="Android Studio avec, à gauche, une fonction d'aperçu annotée PreviewFontScale, PreviewScreenSizes et Preview ; à droite, une grille de vignettes du même écran à plusieurs tailles de police et sur téléphone, tablette et ordinateur."
                caption="Les aperçus multiples d'un même écran." />
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>Compose décrit l'interface pour un état donné.</li>
                <li><IC>@Composable</IC> : des fonctions qui émettent l'interface.</li>
                <li><IC>Text</IC>, <IC>Image</IC>, <IC>Icon</IC> et <IC>Button</IC> : les briques de base.</li>
                <li><IC>Column</IC> empile, <IC>Row</IC> aligne, <IC>Box</IC> superpose.</li>
                <li><IC>Arrangement</IC> agit sur l'axe principal, <IC>Alignment</IC> sur l'axe secondaire.</li>
                <li><IC>weight(1f)</IC> répartit l'espace restant.</li>
            </ul>
        </section>
    </>
}
