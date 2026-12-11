import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgNetwork from "@/public/img/module-8/network-inspector.jpg";
import imgRechercheEtats from "@/public/img/module-8/recherche-etats-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Recherche et images avec Coil",
    description: "Interroger l'API Open Library avec plusieurs paramètres et un User-Agent, adapter les DTO avec @SerialName, afficher des couvertures avec Coil, rechercher depuis le clavier et observer le réseau.",
    keywords: ["open library", "@Query", "user-agent", "intercepteur", "@SerialName", "coil", "AsyncImage", "network inspector"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Une vraie API : plusieurs paramètres</h2>
            <p>
                La recherche d'Open Library prend plusieurs paramètres. Chacun a son <IC>@Query</IC>, et peut avoir
                une valeur par défaut :
            </p>
            <ul>
                <li><IC>q</IC> : le texte cherché ;</li>
                <li><IC>limit</IC> : le nombre de résultats ;</li>
                <li><IC>fields</IC> : seulement les champs utiles, pour une réponse plus légère.</li>
            </ul>
            <CodeBlock language="kotlin">{
`interface LivresApi {
    @GET("search.json")
    suspend fun rechercher(
        @Query("q") requete: String,
        @Query("limit") limite: Int = 20,
        @Query("fields") champs: String = "key,title,author_name,first_publish_year,cover_i"
    ): ReponseRecherche
}`
}</CodeBlock>
            <p>
                Open Library demande un en-tête <IC>User-Agent</IC> qui identifie l'application. Un intercepteur
                OkHttp l'ajoute à chaque requête, au moment de construire le client :
            </p>
            <CodeBlock language="kotlin">{
`OkHttpClient.Builder()
    .addInterceptor { chaine ->
        chaine.proceed(chaine.request().newBuilder()
            .header("User-Agent", "CoursAndroid-CollegeLaCite/1.0").build())
    }
    .build()`
}</CodeBlock>
            <ColoredBox title="Astuce">
                Essayez d'abord la recherche dans un navigateur, par exemple
                <IC>https://openlibrary.org/search.json?q=jules+verne&amp;limit=3</IC>.
            </ColoredBox>
        </section>

        <section>
            <h2>Adapter le DTO au JSON : @SerialName</h2>
            <ul>
                <li><IC>@SerialName</IC> relie un nom JSON, comme <IC>author_name</IC>, à un nom Kotlin, comme <IC>auteurs</IC>.</li>
                <li>Un champ qui peut manquer dans le JSON doit avoir une valeur par défaut.</li>
                <li>Un nombre qui peut manquer prend un type nullable, comme <IC>Int?</IC>.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Serializable
data class ReponseRecherche(
    @SerialName("numFound") val total: Int = 0,
    val docs: List<LivreDto> = emptyList()
)

@Serializable
data class LivreDto(
    val key: String,
    val title: String,
    @SerialName("author_name") val auteurs: List<String> = emptyList(),
    @SerialName("first_publish_year") val annee: Int? = null,
    @SerialName("cover_i") val couverture: Int? = null
)

// URL de la couverture : https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`
}</CodeBlock>
            <ColoredBox title="Attention">
                Sans valeur par défaut, un champ absent du JSON fait échouer toute la conversion : la recherche entière
                tombe en erreur à cause d'un seul livre sans auteur.
            </ColoredBox>
        </section>

        <section>
            <h2>Images réseau : AsyncImage</h2>
            <p>
                Coil télécharge les images, les garde en cache (en mémoire et sur le disque) et les affiche.
                Son composable <IC>AsyncImage</IC> reçoit :
            </p>
            <ul>
                <li><IC>model</IC> : l'URL de l'image, ou une ressource, un <IC>Uri</IC>… ;</li>
                <li><IC>placeholder</IC> : l'image affichée pendant le chargement ;</li>
                <li><IC>error</IC> : l'image affichée si le téléchargement échoue.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun Couverture(livre: LivreEnLigne) {
    AsyncImage(
        model = livre.urlCouverture,
        contentDescription = "Couverture de \${livre.titre}",
        placeholder = painterResource(R.drawable.couverture),
        error = painterResource(R.drawable.couverture),
        contentScale = ContentScale.Crop,
        modifier = Modifier
            .size(56.dp, 80.dp)
            .clip(RoundedCornerShape(6.dp))
    )
}`
}</CodeBlock>
            <ColoredBox title="La dépendance">
                <IC>AsyncImage</IC> vient de la bibliothèque <IC>io.coil-kt:coil-compose</IC>, déjà présente dans
                le projet de départ du laboratoire 16. Coil utilise la permission <IC>INTERNET</IC> de l'application.
            </ColoredBox>
        </section>

        <section>
            <h2>Rechercher depuis le clavier</h2>
            <p>
                <IC>ImeAction.Search</IC> transforme la touche Entrée du clavier en loupe, et <IC>onSearch</IC> déclenche
                la recherche. La requête est un <IC>StateFlow</IC> du <IC>ViewModel</IC> : elle survit à la rotation.
                L'écran affiche ensuite le contenu qui correspond à l'état :
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun EcranRechercheContenu(
    requete: String,
    etat: RechercheUiState,
    onRequete: (String) -> Unit,
    onRechercher: () -> Unit
) {
    Column {
        OutlinedTextField(
            value = requete,
            onValueChange = onRequete,
            label = { Text("Titre, auteur ou sujet") },
            singleLine = true,
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
            keyboardActions = KeyboardActions(onSearch = { onRechercher() })
        )
        when (etat) {
            RechercheUiState.Accueil -> Text("Cherchez un livre par son titre ou son auteur.")
            RechercheUiState.Chargement -> LinearProgressIndicator()
            RechercheUiState.Aucun -> Text("Aucun livre trouvé.")
            is RechercheUiState.Resultats -> LazyColumn { items(etat.livres) { LigneLivre(it) } }
            is RechercheUiState.Erreur -> Text(etat.message)
        }
    }
}`
}</CodeBlock>
            <Figure
                src={imgRechercheEtats}
                alt="Deux aperçus de l'écran de recherche avec le champ « Titre, auteur ou sujet ». À gauche, le champ est vide et le texte « Cherchez un livre par son titre ou son auteur. » s'affiche dessous. À droite, le champ contient « zzqxw » et le texte « Aucun livre trouvé. » s'affiche dessous."
                caption="Deux états de l'écran : Accueil, avant la première recherche, et Aucun, quand la recherche ne trouve rien."
                source="Android Studio, projet d'exemple du cours"
                width="36rem" />
        </section>

        <section>
            <h2>Observer le réseau : le Network Inspector</h2>
            <ol>
                <li>Lancez l'application et faites une recherche.</li>
                <li>Ouvrez <strong>View › Tool Windows › App Inspection</strong>, onglet <strong>Network Inspector</strong>.</li>
                <li>Chaque barre de la chronologie est une requête, avec sa taille et sa durée.</li>
                <li>Cliquez sur une ligne pour voir l'URL, les en-têtes (dont le <IC>User-Agent</IC>) et la réponse JSON.</li>
            </ol>
            <Figure
                src={imgNetwork}
                alt="Onglet Network Inspector de la fenêtre App Inspection : en haut, une chronologie du trafic réseau ; en dessous, la liste des requêtes avec leur nom, leur taille, leur type, leur statut et leur durée ; à droite, le détail d'une requête sélectionnée."
                caption="Le Network Inspector pendant une recherche." />
            <p>
                Les lignes du <IC>HttpLoggingInterceptor</IC> apparaissent aussi dans le Logcat, avec le filtre
                <IC>okhttp</IC>. Le Logcat a été présenté au <Link href="/module-1/android-studio">module 1</Link>.
            </p>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>HTTP : une méthode, une URL, des paramètres, un code de statut et du JSON.</li>
                <li>La permission <IC>INTERNET</IC>.</li>
                <li>Retrofit : une interface avec <IC>@GET</IC> et <IC>@Query</IC>, et des fonctions <IC>suspend</IC>.</li>
                <li>Plusieurs <IC>@Query</IC> ; un intercepteur OkHttp pour le <IC>User-Agent</IC>.</li>
                <li><IC>@SerialName</IC> et des valeurs par défaut dans les DTO.</li>
                <li>Coil : <IC>AsyncImage</IC>, <IC>placeholder</IC>, <IC>error</IC> et le cache.</li>
            </ul>
            <p>
                Retrofit et les états de l'écran sont détaillés dans les notes sur
                la <Link href="/module-8/retrofit">consommation d'une API REST avec Retrofit</Link>.
            </p>
        </section>
    </>
}
