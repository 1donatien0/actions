import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgErreurReseau from "@/public/img/module-8/erreur-reseau-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Consommer une API REST avec Retrofit",
    description: "Requête HTTP et réponse JSON, permission INTERNET, interface Retrofit et client OkHttp, DTO avec kotlinx.serialization, et états de chargement, de succès et d'erreur.",
    keywords: ["api rest", "http", "json", "retrofit", "okhttp", "kotlinx.serialization", "dto", "sealed interface", "INTERNET"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Une requête, une réponse</h2>
            <p>
                Le client envoie une requête, le serveur répond. La méthode <IC>GET</IC> lit une ressource ;
                <IC>POST</IC>, <IC>PUT</IC> et <IC>DELETE</IC> la modifient. Les paramètres de la requête suivent
                le <IC>?</IC> de l'adresse.
            </p>
            <p>
                La réponse commence par un code de statut : <IC>200</IC> pour un succès, <IC>404</IC> pour une ressource
                introuvable, <IC>500</IC> pour une erreur du serveur. Son contenu est du JSON, fait d'objets
                <IC>{"{ }"}</IC> et de tableaux <IC>[ ]</IC>.
            </p>
            <CodeBlock language="terminal">{
`GET https://jsonplaceholder.typicode.com/todos?userId=1

HTTP/1.1 200 OK
Content-Type: application/json

[
  { "userId": 1, "id": 1, "title": "delectus aut autem", "completed": false },
  { "userId": 1, "id": 2, "title": "quis ut nam facilis", "completed": false },
  …
]`
}</CodeBlock>
            <ColoredBox title="Astuce">
                Ouvrez l'adresse dans un navigateur avant d'écrire le moindre code : vous voyez exactement le JSON
                que l'application recevra.
            </ColoredBox>
        </section>

        <section>
            <h2>Préparer le projet</h2>
            <p>
                L'application doit déclarer la permission <IC>INTERNET</IC> dans <IC>AndroidManifest.xml</IC>,
                avant la balise <IC>{"<application>"}</IC>. Sans elle, le premier appel réseau lève une
                <IC>SecurityException</IC>.
            </p>
            <CodeBlock language="xml">{
`<uses-permission android:name="android.permission.INTERNET" />`
}</CodeBlock>
            <p>
                Il faut aussi trois bibliothèques : Retrofit, son convertisseur <IC>kotlinx-serialization</IC>, et
                le journal d'OkHttp (<IC>logging-interceptor</IC>), ainsi que le plugin de sérialisation déjà vu au
                module 5. Les projets de départ des laboratoires les contiennent.
            </p>
            <ColoredBox title="À retenir">
                Jamais d'appel réseau sur le fil principal : il gèlerait l'interface. Avec Retrofit et une fonction
                <IC>suspend</IC>, l'appel se fait automatiquement en arrière-plan.
            </ColoredBox>
        </section>

        <section>
            <h2>Retrofit : l'interface et le client</h2>
            <ul>
                <li><IC>@GET("todos")</IC> donne le chemin, ajouté à l'URL de base.</li>
                <li><IC>@Query("userId")</IC> ajoute un paramètre de requête.</li>
                <li><IC>suspend</IC> : l'appel se fait dans une coroutine.</li>
                <li>Un seul objet, <IC>Reseau</IC>, construit Retrofit, une seule fois, grâce à <IC>by lazy</IC>.</li>
            </ul>
            <CodeBlock language="kotlin">{
`interface TachesApi {
    @GET("todos")
    suspend fun taches(@Query("userId") userId: Int): List<TacheDto>
}

object Reseau {
    private val json = Json { ignoreUnknownKeys = true }

    val api: TachesApi by lazy {
        Retrofit.Builder()
            .baseUrl("https://jsonplaceholder.typicode.com/")
            .client(OkHttpClient.Builder()
                .addInterceptor(HttpLoggingInterceptor().apply {
                    level = HttpLoggingInterceptor.Level.BASIC
                })
                .build())
            .addConverterFactory(json.asConverterFactory("application/json".toMediaType()))
            .build()
            .create(TachesApi::class.java)
    }
}`
}</CodeBlock>
            <ColoredBox title="Attention">
                L'URL de base de Retrofit doit se terminer par une barre oblique <IC>/</IC>. Sans elle, Retrofit
                refuse de construire le client.
            </ColoredBox>
        </section>

        <section>
            <h2>Le DTO et le modèle</h2>
            <ul>
                <li>Le DTO (<em>Data Transfer Object</em>) suit exactement la forme du JSON.</li>
                <li><IC>@Serializable</IC> génère le code de conversion.</li>
                <li><IC>ignoreUnknownKeys</IC> fait ignorer les champs du JSON que le DTO ne déclare pas.</li>
                <li>Une fonction, <IC>versTache()</IC>, convertit le DTO vers le modèle de l'application.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Serializable
data class TacheDto(
    val userId: Int,
    val id: Int,
    val title: String,
    val completed: Boolean
)

fun TacheDto.versTache() = Tache(id = id, titre = title, terminee = completed)

class TachesRepository(private val api: TachesApi) {
    suspend fun taches(utilisateur: Int = 1): List<Tache> =
        api.taches(utilisateur).map { it.versTache() }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Les états de l'écran : chargement, succès, erreur</h2>
            <p>
                Un appel réseau peut être en cours, réussir ou échouer. Une <IC>sealed interface</IC> décrit ces trois
                états exclusifs : un <IC>when</IC> sur l'état est alors exhaustif, et le compilateur signale un cas oublié.
            </p>
            <ul>
                <li><IC>IOException</IC> : pas de réseau, ou la connexion a été coupée.</li>
                <li><IC>HttpException</IC> : le serveur a répondu avec un code d'erreur.</li>
                <li><IC>charger()</IC> sert aussi au bouton « Réessayer ».</li>
            </ul>
            <CodeBlock language="kotlin">{
`sealed interface TachesUiState {
    data object Chargement : TachesUiState
    data class Succes(val taches: List<Tache>) : TachesUiState
    data class Erreur(val message: String) : TachesUiState
}

class TachesViewModel(private val depot: TachesRepository) : ViewModel() {
    private val _uiState = MutableStateFlow<TachesUiState>(TachesUiState.Chargement)
    val uiState: StateFlow<TachesUiState> = _uiState.asStateFlow()

    init { charger() }

    fun charger() {
        _uiState.value = TachesUiState.Chargement
        viewModelScope.launch {
            _uiState.value = try {
                TachesUiState.Succes(depot.taches())
            } catch (e: IOException) {
                TachesUiState.Erreur("Pas de connexion Internet")
            } catch (e: HttpException) {
                TachesUiState.Erreur("Erreur du serveur (\${e.code()})")
            }
        }
    }
}`
}</CodeBlock>
            <ColoredBox title="Tester">
                Activez le mode avion sur l'émulateur, puis relancez le chargement : l'écran doit afficher le message
                d'erreur et le bouton « Réessayer », sans planter.
            </ColoredBox>
            <Figure
                src={imgErreurReseau}
                alt="Aperçu de l'état d'erreur : le message « Pas de connexion Internet », centré, et en dessous un bouton « Réessayer »."
                caption="L'état Erreur : le message et le bouton qui rappelle charger()."
                source="Android Studio, projet d'exemple du cours"
                width="16rem" />
        </section>
    </>
}
