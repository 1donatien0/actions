import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgCouches from "@/public/img/module-6/couches-architecture.jpg";
import imgCycleVie from "@/public/img/module-6/cycle-vie-viewmodel.png";
import imgResultatsTests from "@/public/img/module-1/resultats-tests.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "ViewModel et état de l'écran",
    description: "Les couches d'une application, le cycle de vie du ViewModel, l'état exposé par un StateFlow et une data class UiState, le lien avec Compose et les tests unitaires.",
    keywords: ["viewmodel", "stateflow", "uistate", "collectAsStateWithLifecycle", "architecture", "tests unitaires"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Les couches recommandées par Google</h2>
            <ul>
                <li><strong>UI</strong> : les composables, et les objets qui gardent leur état, comme le <IC>ViewModel</IC>.</li>
                <li><strong>Domaine</strong>, facultatif : des règles réutilisables par plusieurs écrans.</li>
                <li><strong>Données</strong> : les dépôts et leurs sources, comme une base de données ou le réseau.</li>
            </ul>
            <p>Chaque couche ne connaît que celle du dessous : les flèches ne vont que vers le bas.</p>
            <Figure
                src={imgCouches}
                alt="Schéma de trois couches empilées : UI Layer en haut, Domain Layer (optional) au milieu, Data Layer en bas, reliées par des flèches qui descendent."
                caption="Les trois couches d'une application Android."
                width="40rem" />
        </section>

        <section>
            <h2>Le cycle de vie d'un ViewModel</h2>
            <p>
                À la rotation, l'activité est détruite puis recréée. Le <IC>ViewModel</IC>, lui, reste en place :
                l'état de l'écran n'est pas perdu. Il n'est détruit, avec un appel à <IC>onCleared()</IC>, que lorsque
                l'utilisateur quitte l'écran pour de bon.
            </p>
            <Figure
                src={imgCycleVie}
                alt="Chronologie d'une activité : onCreate, onStart, onResume, puis à la rotation onPause, onStop, onDestroy et de nouveau onCreate, onStart, onResume, puis après finish() onPause, onStop, onDestroy. À côté, une seule bande ViewModel Scope couvre toute la durée et se termine par onCleared()."
                caption="Le ViewModel couvre les deux vies de l'activité, de part et d'autre de la rotation."
                width="24rem" />
            <ColoredBox title="Attention">
                Ne gardez jamais une référence à une activité, à un contexte d'activité ou à une vue dans un
                <IC>ViewModel</IC> : il vit plus longtemps qu'eux, et la mémoire ne serait jamais libérée.
            </ColoredBox>
        </section>

        <section>
            <h2>StateFlow et UiState</h2>
            <ul>
                <li><IC>UiState</IC> est une <IC>data class</IC> immuable qui décrit tout l'écran.</li>
                <li>Le <IC>MutableStateFlow</IC> est privé ; le <IC>StateFlow</IC> public est en lecture seule.</li>
                <li><IC>{"update { }"}</IC> remplace l'état par une copie modifiée.</li>
                <li>Les fonctions publiques du <IC>ViewModel</IC> sont les événements de l'écran.</li>
            </ul>
            <CodeBlock language="kotlin">{
`data class TachesUiState(
    val taches: List<Tache> = emptyList(),
    val masquerTerminees: Boolean = false
) {
    val restantes: Int get() = taches.count { !it.terminee }
}

class TachesViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(TachesUiState(tachesExemple()))
    val uiState: StateFlow<TachesUiState> = _uiState.asStateFlow()

    fun basculer(id: Int) {
        _uiState.update { etat ->
            etat.copy(taches = etat.taches.map {
                if (it.id == id) it.copy(terminee = !it.terminee) else it
            })
        }
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Relier à Compose : collectAsStateWithLifecycle</h2>
            <p>
                <IC>viewModel()</IC> fournit le <IC>ViewModel</IC>, et c'est le même après une rotation.
                <IC>collectAsStateWithLifecycle()</IC> transforme son <IC>StateFlow</IC> en état Compose, et arrête
                l'observation quand l'application passe en arrière-plan.
            </p>
            <p>
                L'écran se sépare en deux : un composable <strong>avec</strong> <IC>ViewModel</IC>, qui ne fait que
                le brancher, et un composable <strong>sans état</strong>, qui reçoit l'état et des références de fonctions.
                Ce second composable se prévisualise sans <IC>ViewModel</IC>.
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun EcranTaches(vm: TachesViewModel = viewModel()) {
    val etat by vm.uiState.collectAsStateWithLifecycle()
    EcranTachesContenu(
        etat = etat,
        onAjouter = vm::ajouter,
        onBasculer = vm::basculer,
        onSupprimer = vm::supprimer,
        onMasquer = vm::masquerTerminees
    )
}`
}</CodeBlock>
            <ColoredBox title="Les dépendances">
                <IC>viewModel()</IC> vient de <IC>lifecycle-viewmodel-compose</IC>, et
                <IC>collectAsStateWithLifecycle()</IC> de <IC>lifecycle-runtime-compose</IC>.
                Les projets de départ des laboratoires les contiennent déjà.
            </ColoredBox>
        </section>

        <section>
            <h2>Tester le ViewModel</h2>
            <p>
                Le <IC>ViewModel</IC> ne dépend pas de l'interface : un simple test JUnit suffit. On appelle un
                événement, puis on vérifie <IC>uiState.value</IC>. Les tests se trouvent dans <IC>app/src/test</IC>.
            </p>
            <CodeBlock language="kotlin">{
`class TachesViewModelTest {
    @Test fun ajouter_une_tache() {
        val vm = TachesViewModel()
        vm.ajouter("  Lire le chapitre 6  ")
        val etat = vm.uiState.value
        assertEquals(6, etat.taches.size)
        assertEquals("Lire le chapitre 6", etat.taches.last().titre)
    }

    @Test fun ignorer_un_titre_vide() {
        val vm = TachesViewModel()
        vm.ajouter("   ")
        assertEquals(5, vm.uiState.value.taches.size)
    }
}`
}</CodeBlock>
            <p>
                Ouvrez <IC>TachesViewModelTest</IC>, dans le dossier marqué <strong>(test)</strong>, puis cliquez sur la
                flèche verte dans la marge et choisissez <strong>Run</strong>. Un test vert a réussi ; pour un test rouge,
                cliquez dessus pour voir la valeur attendue et la valeur obtenue. Relancez les tests après chaque correction.
            </p>
            <Figure
                src={imgResultatsTests}
                alt="La fenêtre Run d'Android Studio après l'exécution de ExercicesTest : le bandeau indique 8 tests passed et chacun des huit tests a une coche verte."
                caption="La fenêtre des résultats : la même qu'au laboratoire 2."
                source="Capture d'écran d'Android Studio, solution du laboratoire 2"
                width="44rem" />
        </section>
    </>
}
