import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgFichier from "@/public/img/module-7/fichier-preferences.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Préférences avec DataStore",
    description: "Preferences DataStore, dépôt de préférences avec des clés typées, lecture en Flow et écriture avec edit, état combiné avec Room et premier lancement.",
    keywords: ["datastore", "preferences", "preferencesDataStore", "edit", "flow", "combine", "room", "premier lancement"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Preferences DataStore</h2>
            <p>
                DataStore enregistre de petites paires clé-valeur : <IC>String</IC>, <IC>Int</IC>, <IC>Boolean</IC>…
                Il remplace <IC>SharedPreferences</IC>, car il est asynchrone : il ne bloque jamais l'interface.
                Les lectures sont des <IC>Flow</IC>, et les écritures des fonctions <IC>suspend</IC>.
            </p>
            <p>
                On y garde par exemple l'ordre de tri choisi, l'option « seulement les favoris », ou un thème sombre forcé.
                Pour des données structurées ou nombreuses, on revient à <Link href="/module-7/room">Room</Link>.
            </p>
        </section>

        <section>
            <h2>Le dépôt de préférences</h2>
            <ul>
                <li><IC>preferencesDataStore</IC> crée une seule instance par fichier, attachée au <IC>Context</IC>.</li>
                <li>Chaque préférence a une clé typée, comme <IC>stringPreferencesKey</IC> ou <IC>booleanPreferencesKey</IC>.</li>
                <li><IC>{"data.map { }"}</IC> donne un <IC>Flow</IC>, avec une valeur par défaut si la clé est absente.</li>
                <li><IC>{"edit { }"}</IC> écrit de façon atomique : tout ou rien.</li>
            </ul>
            <CodeBlock language="kotlin">{
`val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "preferences")

class PreferencesRepository(private val dataStore: DataStore<Preferences>) {
    private object Cles {
        val TRI = stringPreferencesKey("tri")
        val SEULEMENT_FAVORIS = booleanPreferencesKey("seulement_favoris")
    }

    val tri: Flow<Tri> = dataStore.data.map { prefs ->
        prefs[Cles.TRI]?.let { runCatching { Tri.valueOf(it) }.getOrNull() } ?: Tri.TITRE
    }

    suspend fun changerTri(tri: Tri) {
        dataStore.edit { it[Cles.TRI] = tri.name }
    }
}`
}</CodeBlock>
            <ColoredBox title="Attention">
                Déclarez <IC>preferencesDataStore</IC> une seule fois, au niveau du fichier. Deux instances sur le même
                fichier provoquent une erreur à l'exécution.
            </ColoredBox>
        </section>

        <section>
            <h2>Voir le fichier des préférences</h2>
            <p>
                Ouvrez <strong>View › Tool Windows › Device Explorer</strong>, puis allez dans
                <IC>data › data › com.collegelacite.labo14 › files › datastore</IC>. Le fichier
                <IC>preferences.preferences_pb</IC> contient les préférences. Il est binaire : on le vérifie surtout
                par son existence et sa date de modification.
            </p>
            <Figure
                src={imgFichier}
                alt="Fenêtre Device Explorer d'Android Studio, onglet Files : l'arborescence du système de fichiers de l'émulateur, avec pour chaque dossier ses permissions, sa date et sa taille."
                caption="Le Device Explorer, qui parcourt les fichiers de l'émulateur."
                width="28rem" />
        </section>

        <section>
            <h2>Un état, trois sources</h2>
            <p>
                Dans le catalogue, les livres viennent de Room, alors que le tri et le filtre viennent de DataStore.
                <IC>combine</IC> recalcule l'écran dès qu'une des trois sources change :
            </p>
            <CodeBlock language="kotlin">{
`class CatalogueViewModel(
    private val dao: LivreDao,
    private val preferences: PreferencesRepository
) : ViewModel() {

    val uiState: StateFlow<CatalogueUiState> =
        combine(dao.tous(), preferences.tri, preferences.seulementFavoris) { livres, tri, favoris ->
            val filtres = livres.filter { !favoris || it.favori }
            CatalogueUiState(
                livres = when (tri) {
                    Tri.TITRE -> filtres.sortedBy { it.titre }
                    Tri.AUTEUR -> filtres.sortedBy { it.auteur }
                    Tri.ANNEE -> filtres.sortedBy { it.annee }
                },
                tri = tri,
                seulementFavoris = favoris
            )
        }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), CatalogueUiState())

    // …
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Premier lancement : remplir la base au besoin</h2>
            <ul>
                <li>Dans le bloc <IC>init</IC> du <IC>ViewModel</IC> : si la table est vide, on insère les exemples.</li>
                <li><IC>OnConflictStrategy.REPLACE</IC> évite les erreurs de doublon.</li>
                <li>Une requête <IC>UPDATE</IC> peut modifier une colonne directement, sans lire la ligne d'abord.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Dao
interface LivreDao {
    @Query("SELECT * FROM livres") fun tous(): Flow<List<Livre>>
    @Query("SELECT COUNT(*) FROM livres") suspend fun compter(): Int

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insererTous(livres: List<Livre>)

    @Query("UPDATE livres SET favori = NOT favori WHERE id = :id")
    suspend fun basculerFavori(id: Int)
}

// Dans CatalogueViewModel
init {
    viewModelScope.launch {
        if (dao.compter() == 0) dao.insererTous(livresExemple())
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>La mémoire, DataStore ou Room, selon les données.</li>
                <li>Room : une entité, un DAO et une base, avec le code généré par KSP.</li>
                <li>La lecture en <IC>Flow</IC>, l'écriture en <IC>suspend</IC>.</li>
                <li>DataStore pour les petites préférences.</li>
                <li>Des clés typées ; <IC>{"data.map { }"}</IC> ; <IC>{"edit { }"}</IC>.</li>
                <li>Une seule instance par fichier, avec <IC>preferencesDataStore</IC>.</li>
            </ul>
        </section>
    </>
}
