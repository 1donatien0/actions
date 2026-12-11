import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgBarreOnglets from "@/public/img/module-5/barre-onglets-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Arguments et barre de navigation",
    description: "Routes avec plusieurs arguments, barre de navigation Material 3, gestion de la pile avec popUpTo, saveState et restoreState, et adaptation à l'écran courant.",
    keywords: ["navigationbar", "navigationbaritem", "popUpTo", "saveState", "restoreState", "launchSingleTop", "hasRoute", "currentBackStackEntryAsState"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Les routes de la bibliothèque</h2>
            <p>
                L'application de la bibliothèque a trois destinations de premier niveau, les onglets, et deux
                destinations de détail qui reçoivent un argument. Un argument peut être un <IC>Int</IC>, une
                <IC>String</IC>, un <IC>Boolean</IC>… ou avoir une valeur par défaut.
            </p>
            <CodeBlock language="kotlin">{
`// Premier niveau : la barre de navigation
@Serializable object CatalogueRoute
@Serializable object AuteursRoute
@Serializable object AProposRoute

// Détail : avec arguments
@Serializable data class FicheRoute(val id: Int)
@Serializable data class AuteurRoute(val nom: String)`
}</CodeBlock>
            <p>Dans le <IC>NavHost</IC>, chaque destination lit son argument avec <IC>toRoute()</IC> :</p>
            <CodeBlock language="kotlin">{
`// Extrait du bloc NavHost { … }
composable<AuteurRoute> {
    val nom = it.toRoute<AuteurRoute>().nom
    EcranLivresAuteur(nom, onOuvrir = { id -> navController.navigate(FicheRoute(id)) })
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Décrire les onglets</h2>
            <p>
                Chaque onglet est décrit par une petite <IC>data class</IC> : sa route, la classe de cette route,
                son libellé et son icône. La barre se place dans le <IC>bottomBar</IC> du <IC>Scaffold</IC>,
                avec un <IC>NavigationBarItem</IC> par onglet. Prévoyez de 3 à 5 onglets au maximum.
            </p>
            <CodeBlock language="kotlin">{
`data class Onglet(
    val route: Any,
    val classe: KClass<*>,
    val libelle: String,
    val icone: ImageVector
)

val onglets = listOf(
    Onglet(CatalogueRoute, CatalogueRoute::class, "Catalogue", Icons.Outlined.MenuBook),
    Onglet(AuteursRoute, AuteursRoute::class, "Auteurs", Icons.Outlined.People),
    Onglet(AProposRoute, AProposRoute::class, "À propos", Icons.Outlined.Info)
)`
}</CodeBlock>
        </section>

        <section>
            <h2>Naviguer vers un onglet sans empiler</h2>
            <p>
                Un clic sur un onglet ne doit pas empiler sans fin. Trois options règlent la pile :
            </p>
            <ul>
                <li><IC>popUpTo(start)</IC> vide la pile jusqu'à la destination de départ ;</li>
                <li><IC>saveState</IC> et <IC>restoreState</IC> conservent l'état de chaque onglet, par exemple la position de défilement ;</li>
                <li><IC>launchSingleTop</IC> évite un doublon quand on reclique sur l'onglet courant.</li>
            </ul>
            <p>Résultat : le bouton Retour ramène au Catalogue, puis quitte l'application.</p>
            <CodeBlock language="kotlin">{
`// Dans le bottomBar du Scaffold
NavigationBar {
    onglets.forEach { o ->
        NavigationBarItem(
            selected = destination?.hierarchy?.any { it.hasRoute(o.classe) } == true,
            onClick = {
                navController.navigate(o.route) {
                    popUpTo(navController.graph.findStartDestination().id) {
                        saveState = true
                    }
                    launchSingleTop = true
                    restoreState = true
                }
            },
            icon = { Icon(o.icone, contentDescription = null) },
            label = { Text(o.libelle) }
        )
    }
}`
}</CodeBlock>
            <ColoredBox title="Accessibilité">
                L'icône a une <IC>contentDescription</IC> nulle parce que le libellé, juste en dessous, dit déjà
                la même chose : TalkBack ne lit ainsi l'onglet qu'une seule fois.
            </ColoredBox>
            <Figure
                src={imgBarreOnglets}
                alt="Aperçu d'une barre de navigation à trois onglets : Catalogue, avec une icône de livre ouvert, Auteurs, avec une icône de personnes, et À propos, avec une icône d'information. L'onglet Catalogue est sélectionné : son icône est sur une pastille colorée et son libellé est en gras."
                caption="La NavigationBar : une icône et un libellé par onglet, et une pastille sur l'onglet courant."
                source="Android Studio, projet d'exemple du cours"
                width="32rem" />
        </section>

        <section>
            <h2>Observer l'écran courant</h2>
            <p>
                <IC>currentBackStackEntryAsState()</IC> donne un état qui change à chaque navigation. On en tire la
                destination courante, et <IC>hasRoute(classe)</IC> la compare à une route. C'est ce qui permet de
                mettre l'onglet courant en évidence, et d'afficher la flèche de retour seulement hors des onglets :
            </p>
            <CodeBlock language="kotlin">{
`@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun BarreDuHaut(navController: NavHostController) {
    val entree by navController.currentBackStackEntryAsState()
    val destination = entree?.destination
    val premierNiveau = onglets.any { destination?.hasRoute(it.classe) == true }

    TopAppBar(
        title = { Text("Bibliothèque") },
        navigationIcon = {
            if (!premierNiveau && destination != null) {
                IconButton(onClick = { navController.navigateUp() }) {
                    Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Retour")
                }
            }
        }
    )
}`
}</CodeBlock>
            <p>
                La flèche de retour et <IC>navigateUp()</IC> sont présentés dans les notes
                sur la <Link href="/module-5/navigation">navigation entre les écrans</Link>.
            </p>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li><IC>NavController</IC>, <IC>NavHost</IC> et la pile de retour.</li>
                <li>Routes typées : un <IC>object</IC> ou une <IC>data class</IC> annotés <IC>@Serializable</IC>.</li>
                <li><IC>{"composable<Route> { … }"}</IC> dans le <IC>NavHost</IC>.</li>
                <li>Des arguments typés : <IC>Int</IC>, <IC>String</IC>…</li>
                <li><IC>NavigationBar</IC> dans le <IC>bottomBar</IC> du <IC>Scaffold</IC>.</li>
                <li><IC>popUpTo</IC>, <IC>saveState</IC>, <IC>restoreState</IC> et <IC>launchSingleTop</IC>.</li>
            </ul>
        </section>
    </>
}
