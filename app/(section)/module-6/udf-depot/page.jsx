import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgFlux from "@/public/img/module-6/flux-unidirectionnel.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Flux unidirectionnel et dépôt",
    description: "Le flux de données unidirectionnel, le dépôt et son interface, l'état calculé avec combine et stateIn, la fabrique de ViewModel et viewModelScope.",
    keywords: ["udf", "flux unidirectionnel", "repository", "dépôt", "flow", "combine", "stateIn", "viewModelFactory", "viewModelScope"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>L'état descend, les événements montent</h2>
            <ul>
                <li>Le <IC>ViewModel</IC> expose l'état de l'interface.</li>
                <li>L'interface lui envoie des événements : un clic, une saisie.</li>
                <li>Le <IC>ViewModel</IC> applique la logique et produit un nouvel état.</li>
            </ul>
            <p>
                C'est le <strong>flux de données unidirectionnel</strong> (<em>Unidirectional Data Flow</em>, UDF).
                Il n'y a qu'une seule source de vérité, le <IC>ViewModel</IC> : l'écran ne peut plus afficher
                deux versions différentes de la même donnée.
            </p>
            <Figure
                src={imgFlux}
                alt="Schéma : la couche Data Layer envoie les données de l'application au ViewModel, dans la couche UI Layer. Le ViewModel transmet l'état de l'interface (UI state) vers le bas aux éléments d'interface (UI elements), qui renvoient des événements (events) vers le haut au ViewModel."
                caption="L'état descend vers l'interface, les événements remontent vers le ViewModel."
                width="36rem" />
        </section>

        <section>
            <h2>Le dépôt : interface et implémentation</h2>
            <p>
                Le dépôt (<em>repository</em>) est la porte d'entrée vers les données. Le <IC>ViewModel</IC> dépend de
                son <strong>interface</strong>, pas de son implémentation : aujourd'hui les données sont en mémoire,
                au module 7 elles viendront de Room, et au module 8 du réseau, sans changer le <IC>ViewModel</IC>.
            </p>
            <p>
                Les données sont exposées sous forme de <IC>Flow</IC> : quand elles changent, tous ceux qui les
                observent reçoivent la nouvelle version.
            </p>
            <CodeBlock language="kotlin">{
`interface LivresRepository {
    fun livres(): Flow<List<Livre>>
    suspend fun basculerFavori(id: Int)
}

class LivresRepositoryMemoire(
    depart: List<Livre> = livresExemple()
) : LivresRepository {
    private val donnees = MutableStateFlow(depart)

    override fun livres(): Flow<List<Livre>> = donnees.asStateFlow()

    override suspend fun basculerFavori(id: Int) {
        donnees.update { liste ->
            liste.map { if (it.id == id) it.copy(favori = !it.favori) else it }
        }
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Combiner des flux : combine et stateIn</h2>
            <p>
                L'état de l'écran est <strong>calculé</strong>, jamais copié. Les choix de l'utilisateur, comme le texte
                recherché ou le filtre des favoris, sont eux aussi des flux.
            </p>
            <ul>
                <li><IC>combine</IC> recalcule l'état dès qu'un des flux change.</li>
                <li><IC>stateIn</IC> le convertit en <IC>StateFlow</IC> pour l'interface.</li>
                <li><IC>WhileSubscribed(5_000)</IC> arrête le calcul 5 secondes après la dernière observation : une rotation ne le relance pas.</li>
            </ul>
            <CodeBlock language="kotlin">{
`class CatalogueViewModel(private val depot: LivresRepository) : ViewModel() {
    private val recherche = MutableStateFlow("")
    private val seulementFavoris = MutableStateFlow(false)

    val uiState: StateFlow<CatalogueUiState> =
        combine(depot.livres(), recherche, seulementFavoris) { livres, texte, favoris ->
            CatalogueUiState(
                recherche = texte,
                seulementFavoris = favoris,
                livres = livres
                    .filter { !favoris || it.favori }
                    .filter { texte.isBlank() || it.titre.contains(texte, ignoreCase = true) }
            )
        }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), CatalogueUiState())

    // …
}`
}</CodeBlock>
        </section>

        <section>
            <h2>La fabrique et viewModelScope</h2>
            <p>
                Un <IC>ViewModel</IC> qui reçoit des paramètres, comme son dépôt, a besoin d'une
                <strong> fabrique</strong> : <IC>viewModel()</IC> ne saurait pas quoi lui passer.
                Les fonctions <IC>suspend</IC> du dépôt s'appellent dans une coroutine :
                <IC>viewModelScope.launch</IC> en lance une, qui est annulée automatiquement avec le <IC>ViewModel</IC>.
            </p>
            <CodeBlock language="kotlin">{
`class CatalogueViewModel(private val depot: LivresRepository) : ViewModel() {
    fun basculerFavori(id: Int) {
        viewModelScope.launch { depot.basculerFavori(id) }
    }

    companion object {
        val Factory: ViewModelProvider.Factory = viewModelFactory {
            initializer { CatalogueViewModel(LivresRepositoryMemoire()) }
        }
    }
}

// Dans l'écran
@Composable
fun EcranCatalogue(vm: CatalogueViewModel = viewModel(factory = CatalogueViewModel.Factory)) {
    // …
}`
}</CodeBlock>
            <ColoredBox title="À retenir">
                La fabrique est le seul endroit qui choisit l'implémentation du dépôt. Pour passer de la mémoire
                à Room au module 7, c'est la seule ligne à changer.
            </ColoredBox>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>Les couches UI, domaine (facultative) et données.</li>
                <li>Le <IC>ViewModel</IC> survit à la rotation.</li>
                <li><IC>UiState</IC> : une <IC>data class</IC> immuable qui décrit l'écran.</li>
                <li>UDF : l'état descend, les événements montent.</li>
                <li>Le dépôt cache l'origine des données.</li>
                <li><IC>Flow</IC>, <IC>combine</IC> et <IC>stateIn</IC> : un état calculé.</li>
            </ul>
            <p>
                Le <IC>ViewModel</IC> et <IC>StateFlow</IC> sont présentés dans les notes sur
                le <Link href="/module-6/viewmodel">ViewModel et l'état de l'écran</Link>.
            </p>
        </section>
    </>
}
