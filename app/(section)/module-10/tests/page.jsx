import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgResultatsTests from "@/public/img/module-1/resultats-tests.jpg";
import imgRapportTests from "@/public/img/module-10/rapport-tests-html.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Tester une application",
    description: "La pyramide des tests, un test unitaire avec une fausse API, MainDispatcherRule pour les coroutines, les tests d'interface Compose et le lancement de tous les tests.",
    keywords: ["tests unitaires", "pyramide des tests", "arrange act assert", "fausse api", "MainDispatcherRule", "compose test", "robolectric"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>La pyramide des tests</h2>
            <p>
                Les tests permettent de changer le code sans peur : s'ils restent verts, rien n'est cassé.
                On en écrit de deux sortes, en proportions différentes.
            </p>
            <p>
                <strong>Beaucoup de tests unitaires</strong>, à la base de la pyramide : une fonction, un
                <IC>ViewModel</IC>, une conversion. Ils s'exécutent sur la JVM, en quelques millisecondes, et se trouvent
                dans <IC>app/src/test</IC>.
            </p>
            <p>
                <strong>Moins de tests d'interface</strong>, au sommet : un écran qu'on affiche, sur lequel on clique, et
                dont on vérifie le résultat. Ils s'exécutent sur la JVM avec Robolectric, ou sur un appareil
                (<IC>androidTest</IC>). Ils sont plus lents, mais plus proches de ce que vit l'utilisateur.
            </p>
        </section>

        <section>
            <h2>Une fausse API</h2>
            <p>
                Le <IC>ViewModel</IC> dépend d'une interface, <IC>TachesApi</IC> : en test, on lui donne une fausse
                implémentation. Le test n'utilise aucun réseau, il est donc rapide et toujours fiable. La fausse API peut
                même simuler une erreur, ce qui serait difficile avec un vrai serveur.
            </p>
            <CodeBlock language="kotlin">{
`class FausseApi(var erreur: Exception? = null) : TachesApi {
    var appels = 0

    override suspend fun taches(userId: Int): List<TacheDto> {
        appels++
        erreur?.let { throw it }
        return listOf(TacheDto(userId, 1, "delectus aut autem", false))
    }
}

class TachesViewModelTest {
    @get:Rule val main = MainDispatcherRule()   // expliquée plus bas

    @Test fun erreur_reseau() {
        // Arrange et Act : le ViewModel charge les tâches dès sa création
        val vm = TachesViewModel(TachesRepository(FausseApi(IOException())))
        // Assert
        assertEquals(TachesUiState.Erreur("Pas de connexion Internet"), vm.uiState.value)
    }
}`
}</CodeBlock>
            <ColoredBox title="Arrange, Act, Assert">
                Chaque test suit trois étapes : <strong>préparer</strong> les données et les objets,
                <strong> agir</strong> en appelant la fonction testée, puis <strong>vérifier</strong> le résultat.
                Un test ne vérifie qu'une seule chose, et son nom dit laquelle.
            </ColoredBox>
        </section>

        <section>
            <h2>Coroutines en test : MainDispatcherRule</h2>
            <p>
                <IC>viewModelScope</IC> lance ses coroutines sur <IC>Dispatchers.Main</IC>, le fil de l'interface.
                Sur la JVM, ce fil n'existe pas : le test échouerait. Une règle JUnit le remplace par un
                <IC>UnconfinedTestDispatcher</IC>, qui exécute les coroutines tout de suite. Elle vient de la
                bibliothèque <IC>kotlinx-coroutines-test</IC>.
            </p>
            <CodeBlock language="kotlin">{
`class MainDispatcherRule : TestWatcher() {
    override fun starting(description: Description) {
        Dispatchers.setMain(UnconfinedTestDispatcher())
    }

    override fun finished(description: Description) {
        Dispatchers.resetMain()
    }
}

class TachesViewModelTest {
    @get:Rule val main = MainDispatcherRule()
    // …
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Tests d'interface : trouver, vérifier, agir</h2>
            <ul>
                <li><IC>createComposeRule()</IC> puis <IC>{"setContent { }"}</IC> affichent le composable à tester.</li>
                <li><IC>onNodeWithText</IC> et <IC>onNodeWithTag</IC> trouvent un élément de l'écran.</li>
                <li><IC>assertIsDisplayed</IC> vérifie, et <IC>performClick</IC> agit.</li>
                <li>On teste le composable <strong>sans état</strong> : on contrôle ainsi toutes ses entrées.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class EcranTachesTest {
    @get:Rule val compose = createComposeRule()

    @Test fun bouton_reessayer() {
        var clics = 0
        compose.setContent {
            EcranTachesContenu(
                TachesUiState.Erreur("Pas de connexion Internet"),
                onReessayer = { clics++ }
            )
        }
        compose.onNodeWithText("Pas de connexion Internet").assertIsDisplayed()
        compose.onNodeWithText("Réessayer").performClick()
        assertEquals(1, clics)
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Lancer tous les tests</h2>
            <p>
                Faites un clic droit sur le dossier marqué <strong>(test)</strong>, puis choisissez
                <strong> Run 'Tests in…'</strong>. Dans le Terminal, la commande équivalente est :
            </p>
            <CodeBlock language="terminal">{
`./gradlew testDebugUnitTest`
}</CodeBlock>
            <p>
                Le rapport HTML se trouve ensuite dans <IC>app/build/reports/tests/</IC>. Au premier lancement, les tests
                Robolectric sont plus lents : Robolectric télécharge une version d'Android pour la JVM.
            </p>
            <Figure
                src={imgResultatsTests}
                alt="La fenêtre Run d'Android Studio après l'exécution de ExercicesTest : le bandeau indique 8 tests passed et chacun des huit tests a une coche verte."
                caption="La fenêtre des résultats des tests, la même qu'aux laboratoires 2 et 11."
                source="Android Studio, solution du laboratoire 2"
                width="44rem" />
            <Figure
                src={imgRapportTests}
                alt="Rapport HTML de Gradle pour la classe ExercicesTest : 8 tests, 0 échec, 0 ignoré, durée 0,019 s, et un encadré vert « 100% successful ». En dessous, le tableau des huit tests avec leur durée et le résultat « passed »."
                caption="Le rapport HTML produit par ./gradlew testDebugUnitTest, ouvert dans un navigateur."
                source="Rapport de tests Gradle, solution du laboratoire 2"
                width="36rem" />
        </section>
    </>
}
