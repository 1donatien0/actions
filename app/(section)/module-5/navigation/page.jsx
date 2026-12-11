import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgBarreRetour from "@/public/img/module-5/barre-retour-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Naviguer entre les écrans",
    description: "Destinations, NavController, NavHost et pile de retour ; dépendances de Navigation Compose ; routes typées avec @Serializable ; flèche de retour.",
    keywords: ["navigation compose", "navcontroller", "navhost", "pile de retour", "serializable", "toRoute", "navigateUp"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Les trois pièces de la navigation</h2>
            <ul>
                <li>Une <strong>destination</strong> est un écran, c'est-à-dire un composable.</li>
                <li>Le <IC>NavController</IC> sait où l'on est, et c'est lui qui navigue.</li>
                <li>Le <IC>NavHost</IC> affiche la destination courante.</li>
            </ul>
            <p>
                Les destinations visitées forment la <strong>pile de retour</strong>. Chaque appel à
                <IC>navigate()</IC> empile une destination, et le bouton Retour la dépile. La première destination
                est le <IC>startDestination</IC>. Toute l'application tient dans une seule activité :
                <IC>MainActivity</IC>.
            </p>
        </section>

        <section>
            <h2>Les dépendances</h2>
            <p>
                Navigation Compose demande la bibliothèque <IC>navigation-compose</IC>, et le plugin de sérialisation
                Kotlin pour les routes typées. Les projets de départ des laboratoires les contiennent déjà ;
                pour un nouveau projet, ajoutez-les au catalogue de versions :
            </p>
            <CodeBlock language="properties">{
`# gradle/libs.versions.toml
[versions]
navigation = "2.8.9"
serialization = "1.8.1"

[libraries]
androidx-navigation-compose = { group = "androidx.navigation",
    name = "navigation-compose", version.ref = "navigation" }
kotlinx-serialization-json = { group = "org.jetbrains.kotlinx",
    name = "kotlinx-serialization-json", version.ref = "serialization" }

[plugins]
kotlin-serialization = { id = "org.jetbrains.kotlin.plugin.serialization",
    version.ref = "kotlin" }`
}</CodeBlock>
            <p>
                Dans <IC>app/build.gradle.kts</IC>, ajoutez ensuite le plugin et les deux bibliothèques,
                puis synchronisez Gradle :
            </p>
            <CodeBlock language="gradle">{
`plugins {
    // …
    alias(libs.plugins.kotlin.serialization)
}

dependencies {
    // …
    implementation(libs.androidx.navigation.compose)
    implementation(libs.kotlinx.serialization.json)
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Déclarer les routes</h2>
            <p>
                Une route est un <IC>object</IC> quand l'écran ne reçoit aucun argument, et une <IC>data class</IC>
                quand il en reçoit. Elle est annotée <IC>@Serializable</IC>. Le compilateur vérifie ainsi le type
                de chaque argument : une erreur de navigation apparaît à la compilation, et non pendant l'exécution.
            </p>
            <CodeBlock language="kotlin">{
`import kotlinx.serialization.Serializable

/** La liste des tâches : aucun argument. */
@Serializable
object ListeRoute

/** Le détail d'une tâche : un argument id de type Int. */
@Serializable
data class DetailRoute(val id: Int)`
}</CodeBlock>
        </section>

        <section>
            <h2>Le NavHost</h2>
            <ul>
                <li><IC>rememberNavController()</IC> crée le contrôleur.</li>
                <li><IC>{"composable<Route>"}</IC> associe une route à un écran.</li>
                <li><IC>navigate(DetailRoute(id))</IC> empile l'écran de détail.</li>
                <li><IC>toRoute()</IC> lit les arguments de la destination.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun AppTaches() {
    val navController = rememberNavController()
    val taches = tachesExemple()

    NavHost(navController = navController, startDestination = ListeRoute) {
        composable<ListeRoute> {
            EcranListe(
                taches = taches,
                onOuvrir = { id -> navController.navigate(DetailRoute(id)) }
            )
        }
        composable<DetailRoute> { entree ->
            val route: DetailRoute = entree.toRoute()
            val tache = taches.first { it.id == route.id }
            EcranDetail(tache, onRetour = { navController.navigateUp() })
        }
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Bonnes pratiques</h2>
            <ul>
                <li>
                    Les écrans ne reçoivent pas le <IC>NavController</IC> : ils reçoivent des callbacks,
                    comme <IC>onOuvrir</IC> et <IC>onRetour</IC>. Ils restent ainsi testables et prévisualisables.
                </li>
                <li>Passez un identifiant, pas un objet complet : l'écran de destination retrouve lui-même la donnée.</li>
                <li>Utilisez un seul <IC>NavHost</IC> pour toute l'application.</li>
            </ul>
            <ColoredBox title="À éviter">
                Passer le <IC>navController</IC> à chaque écran ; mettre des objets complexes dans les arguments ;
                créer une activité par écran.
            </ColoredBox>
        </section>

        <section>
            <h2>La flèche de retour</h2>
            <p>
                La flèche se place dans le <IC>navigationIcon</IC> de la <IC>TopAppBar</IC>. Elle appelle
                <IC>navigateUp()</IC>, qui dépile l'écran courant. Utilisez
                <IC>Icons.AutoMirrored.Filled.ArrowBack</IC> : cette icône s'inverse d'elle-même dans les langues
                qui s'écrivent de droite à gauche. Le bouton Retour du système, lui, fonctionne sans aucun code.
            </p>
            <CodeBlock language="kotlin">{
`TopAppBar(
    title = { Text("Détail de la tâche") },
    navigationIcon = {
        IconButton(onClick = onRetour) {
            Icon(
                Icons.AutoMirrored.Filled.ArrowBack,
                contentDescription = "Retour"
            )
        }
    }
)`
}</CodeBlock>
            <Figure
                src={imgBarreRetour}
                alt="Aperçu d'une TopAppBar : une flèche pointant vers la gauche, puis le titre « Détail de la tâche »."
                caption="La flèche de retour dans le navigationIcon de la TopAppBar."
                source="Android Studio, projet d'exemple du cours"
                width="32rem" />
        </section>
    </>
}
