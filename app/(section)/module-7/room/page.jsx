import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgInspector from "@/public/img/module-7/database-inspector.jpg";
import imgRequete from "@/public/img/module-7/requete-dao.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Base de données Room",
    description: "Où garder les données, dépendances de Room et KSP, entité, DAO et base de données, ViewModel branché sur Room et Database Inspector.",
    keywords: ["room", "ksp", "entity", "dao", "roomdatabase", "flow", "database inspector", "persistance"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Où garder les données ?</h2>
            <p>
                En <strong>mémoire</strong>, dans le <IC>ViewModel</IC>, les données survivent à la rotation, mais elles
                sont perdues quand l'application est fermée ou tuée par le système. C'est parfait pour l'état de l'écran.
            </p>
            <p>
                <strong>Sur l'appareil</strong>, elles survivent à la fermeture et au redémarrage. On choisit l'outil
                selon la nature des données :
            </p>
            <ul>
                <li><strong>DataStore</strong> pour de petites préférences, comme l'ordre de tri ou le thème ;</li>
                <li><strong>Room</strong> pour des données structurées, comme des tâches ou des livres.</li>
            </ul>
        </section>

        <section>
            <h2>Les dépendances : Room et KSP</h2>
            <p>
                Room s'appuie sur une base SQLite, et vérifie les requêtes à la compilation. KSP génère le code de Room
                pendant la compilation ; sa version suit celle de Kotlin (<IC>2.1.20-…</IC> pour Kotlin 2.1.20).
                Il faut trois bibliothèques : <IC>runtime</IC>, <IC>ktx</IC> et <IC>compiler</IC>.
            </p>
            <CodeBlock language="properties">{
`# gradle/libs.versions.toml
[versions]
room = "2.7.1"
ksp = "2.1.20-1.0.32"

[libraries]
androidx-room-runtime = { group = "androidx.room", name = "room-runtime", version.ref = "room" }
androidx-room-ktx = { group = "androidx.room", name = "room-ktx", version.ref = "room" }
androidx-room-compiler = { group = "androidx.room", name = "room-compiler", version.ref = "room" }

[plugins]
ksp = { id = "com.google.devtools.ksp", version.ref = "ksp" }`
}</CodeBlock>
            <CodeBlock language="gradle">{
`// app/build.gradle.kts
plugins {
    // …
    alias(libs.plugins.ksp)
}

dependencies {
    // …
    implementation(libs.androidx.room.runtime)
    implementation(libs.androidx.room.ktx)
    ksp(libs.androidx.room.compiler)
}`
}</CodeBlock>
            <ColoredBox title="À retenir">
                Le compilateur de Room s'ajoute avec <IC>ksp(…)</IC>, et non avec <IC>implementation(…)</IC>.
                Les projets de départ des laboratoires sont déjà configurés.
            </ColoredBox>
        </section>

        <section>
            <h2>Entité et DAO</h2>
            <ul>
                <li><IC>@Entity</IC> : une classe correspond à une table.</li>
                <li><IC>@PrimaryKey(autoGenerate = true)</IC> : Room choisit l'identifiant.</li>
                <li><IC>@Dao</IC> : l'interface des requêtes, vérifiées à la compilation.</li>
                <li>Les écritures sont des fonctions <IC>suspend</IC> ; la lecture est un <IC>Flow</IC>.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Entity(tableName = "taches")
data class Tache(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val titre: String,
    val priorite: Priorite = Priorite.MOYENNE,
    val terminee: Boolean = false
)

@Dao
interface TacheDao {
    @Query("SELECT * FROM taches ORDER BY terminee, id")
    fun toutes(): Flow<List<Tache>>

    @Insert suspend fun inserer(tache: Tache)
    @Update suspend fun mettreAJour(tache: Tache)
    @Delete suspend fun supprimer(tache: Tache)
}`
}</CodeBlock>
        </section>

        <section>
            <h2>La base de données</h2>
            <p>
                La base est une classe abstraite qui hérite de <IC>RoomDatabase</IC>. Elle déclare ses <IC>entities</IC>
                et sa <IC>version</IC>, à augmenter à chaque changement de schéma. Il n'en faut qu'une seule instance
                pour toute l'application : c'est le rôle de la fonction <IC>get</IC>.
            </p>
            <CodeBlock language="kotlin">{
`@Database(entities = [Tache::class], version = 1, exportSchema = false)
abstract class TachesDatabase : RoomDatabase() {
    abstract fun tacheDao(): TacheDao

    companion object {
        @Volatile private var instance: TachesDatabase? = null

        fun get(context: Context): TachesDatabase =
            instance ?: synchronized(this) {
                instance ?: Room.databaseBuilder(
                    context, TachesDatabase::class.java, "taches.db"
                ).build().also { instance = it }
            }
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Le ViewModel branché sur Room</h2>
            <p>
                <IC>dao.toutes()</IC> est un <IC>Flow</IC> : chaque écriture dans la table réémet la liste complète,
                et l'écran se met à jour tout seul. Les écritures se font dans <IC>viewModelScope.launch</IC>.
                La fabrique récupère l'<IC>Application</IC> avec <IC>APPLICATION_KEY</IC>, pour construire la base.
            </p>
            <CodeBlock language="kotlin">{
`class TachesViewModel(private val dao: TacheDao) : ViewModel() {
    private val masquer = MutableStateFlow(false)

    val uiState = combine(dao.toutes(), masquer) { t, m -> TachesUiState(t, m) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TachesUiState())

    fun ajouter(titre: String) {
        viewModelScope.launch { dao.inserer(Tache(titre = titre.trim())) }
    }

    companion object {
        val Factory = viewModelFactory {
            initializer {
                val app = this[APPLICATION_KEY]!!
                TachesViewModel(TachesDatabase.get(app).tacheDao())
            }
        }
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Le Database Inspector</h2>
            <ol>
                <li>Lancez l'application sur l'émulateur.</li>
                <li>Ouvrez <strong>View › Tool Windows › App Inspection</strong>, onglet <strong>Database Inspector</strong>.</li>
                <li>Choisissez l'appareil et le processus de l'application.</li>
                <li>Double-cliquez sur la table <IC>taches</IC> : ses lignes s'affichent.</li>
                <li>Cochez <strong>Live updates</strong> : la table suit l'application en direct.</li>
            </ol>
            <Figure
                src={imgInspector}
                alt="Onglet Database Inspector de la fenêtre App Inspection. À gauche, l'arbre des bases et de leurs tables ; à droite, le contenu d'une table en colonnes, avec la case Live updates au-dessus."
                caption="Le Database Inspector, avec une table ouverte." />
        </section>

        <section>
            <h2>Exécuter une requête du DAO</h2>
            <p>
                Pendant que l'application tourne, ouvrez <IC>TacheDao.kt</IC> et cliquez sur l'icône placée dans la marge
                d'une <IC>@Query</IC>. Le résultat s'affiche dans le Database Inspector. C'est pratique pour vérifier
                un <IC>ORDER BY</IC> ou un <IC>WHERE</IC>.
            </p>
            <Figure
                src={imgRequete}
                alt="Éditeur de code d'une interface DAO : dans la marge, à côté de chaque annotation Query, une petite icône de tableau permet d'exécuter la requête."
                caption="L'icône dans la marge d'une @Query." />
        </section>
    </>
}
