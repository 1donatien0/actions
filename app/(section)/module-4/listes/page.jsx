import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgEntetes from "@/public/img/module-4/entetes-collants-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Listes paresseuses",
    description: "Afficher une longue liste avec LazyColumn et items, des clés stables, des en-têtes collants, un carrousel LazyRow et une grille LazyVerticalGrid.",
    keywords: ["lazycolumn", "items", "key", "stickyheader", "animateitem", "horizontaldivider", "lazyrow", "lazyverticalgrid"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Column ou LazyColumn ?</h2>
            <p>
                Une <IC>Column</IC> avec <IC>verticalScroll</IC> compose tous les éléments d'un coup, même ceux
                qui sont hors de l'écran. C'est correct pour une dizaine d'éléments, mais lent et gourmand pour mille.
            </p>
            <p>
                <IC>LazyColumn</IC> ne compose que les éléments visibles, et les recycle au fil du défilement.
                Elle défile toute seule : on n'écrit plus <IC>verticalScroll</IC>. C'est l'équivalent moderne
                du <IC>RecyclerView</IC> des interfaces en XML.
            </p>
        </section>

        <section>
            <h2>Afficher une liste avec item et items</h2>
            <p>
                Dans une <IC>LazyColumn</IC>, on n'appelle pas les composables directement : on les déclare avec
                <IC>item</IC>, pour un seul bloc comme un titre, et <IC>items</IC>, pour une ligne par élément de la liste.
            </p>
            <ul>
                <li><IC>contentPadding</IC> ajoute des marges autour de la liste ;</li>
                <li><IC>verticalArrangement = Arrangement.spacedBy(…)</IC> espace les éléments ;</li>
                <li><IC>key</IC> donne à chaque élément un identifiant stable.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun ListeLivres(livres: List<Livre>, onClic: (Livre) -> Unit) {
    LazyColumn(
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        item {
            Text("Catalogue", style = MaterialTheme.typography.headlineSmall)
        }
        items(livres, key = { it.id }) { livre ->
            CarteLivre(livre, onClick = { onClic(livre) })
        }
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Pourquoi une clé stable</h2>
            <p>
                Sans clé, Compose reconnaît une ligne à sa position. Si vous supprimez le premier élément, tous les
                suivants changent d'identité : leur état et leurs animations se trompent de ligne. La clé est une
                valeur qui ne change jamais pour un élément donné : son identifiant, et non son index.
            </p>
            <ColoredBox title="À retenir">
                <IC>{"items(liste, key = { it.id })"}</IC> : toujours une clé tirée des données, jamais la position.
            </ColoredBox>
        </section>

        <section>
            <h2>Regrouper sous des en-têtes collants</h2>
            <ul>
                <li><IC>groupBy</IC> regroupe les données en Kotlin, avant l'affichage.</li>
                <li><IC>stickyHeader</IC> crée un en-tête qui reste collé en haut tant que son groupe défile.</li>
                <li><IC>HorizontalDivider</IC> est le séparateur de Material 3.</li>
                <li><IC>Modifier.animateItem()</IC> anime les ajouts et les retraits.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun LivresParGenre(livres: List<Livre>) {
    val parGenre = livres.groupBy { it.genre }
    LazyColumn {
        parGenre.forEach { (genre, liste) ->
            stickyHeader {
                Text(
                    genre,
                    Modifier
                        .fillMaxWidth()
                        .background(MaterialTheme.colorScheme.secondaryContainer)
                        .padding(8.dp)
                )
            }
            items(liste, key = { it.id }) { livre ->
                CarteLivre(livre, Modifier.animateItem())
                HorizontalDivider()
            }
        }
    }
}`
}</CodeBlock>
            <ColoredBox title="L'annotation OptIn">
                Selon la version de Compose, <IC>stickyHeader</IC> peut encore être marquée expérimentale.
                Si Android Studio le signale, placez <IC>@OptIn(ExperimentalFoundationApi::class)</IC> sur
                la fonction. Ce n'est pas une erreur de votre code.
            </ColoredBox>
            <Figure
                src={imgEntetes}
                alt="Aperçu d'une liste de livres groupée par genre. Les en-têtes Science-fiction, Roman et Fantastique ont un fond bleu pâle ; sous chacun, des lignes avec le titre à gauche et l'auteur à droite, séparées par un trait fin."
                caption="Trois groupes, trois en-têtes collants : en défilant, chaque en-tête reste en haut tant que son groupe est visible."
                source="Android Studio, projet d'exemple du cours"
                width="22rem" />
        </section>

        <section>
            <h2>Modifier et supprimer une ligne</h2>
            <p>
                La ligne ne garde pas l'état : elle reçoit l'élément et des callbacks, comme au module 3.
                C'est le composable qui possède la liste qui la modifie. Pour changer un élément, on le remplace par
                une copie avec <IC>copy()</IC> ; pour le retirer, on cherche son identifiant, pas sa position.
                Tout ce qui est calculé à partir de la liste, comme un compteur, se met à jour tout seul.
                Revoyez au besoin les notes sur l'<Link href="/module-3/etat">état et la recomposition</Link>.
            </p>
        </section>

        <section>
            <h2>LazyRow et LazyVerticalGrid</h2>
            <p>
                <IC>LazyRow</IC> fonctionne comme <IC>LazyColumn</IC>, mais à l'horizontale : c'est le carrousel
                des nouveautés. <IC>LazyVerticalGrid</IC> dispose les éléments en grille de cartes.
                Avec <IC>GridCells.Adaptive(minSize = 160.dp)</IC>, le nombre de colonnes dépend de la largeur
                de l'écran : il en gagne en mode paysage.
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun Nouveautes(nouveautes: List<Livre>) {
    LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        items(nouveautes, key = { it.id }) { livre ->
            Couverture(livre, Modifier.width(120.dp))
        }
    }
}

@Composable
fun GrilleLivres(livres: List<Livre>) {
    LazyVerticalGrid(
        columns = GridCells.Adaptive(minSize = 160.dp),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        items(livres, key = { it.id }) { CarteLivre(it) }
    }
}`
}</CodeBlock>
        </section>
    </>
}
