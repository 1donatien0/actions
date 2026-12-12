import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgPartage from "@/public/img/module-9/partage-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Les intentions",
    description: "Intentions explicites et implicites, partage avec ACTION_SEND et createChooser, courriel, agenda et page Web, lancement sans plantage et tests Robolectric.",
    keywords: ["intent", "intention implicite", "ACTION_SEND", "createChooser", "mailto", "CalendarContract", "ActivityNotFoundException", "robolectric"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Explicite ou implicite ?</h2>
            <p>
                Une intention (<IC>Intent</IC>) est un message adressé au système. Une intention <strong>explicite</strong>
                nomme la classe à démarrer, par exemple <IC>Intent(context, AutreActivity::class.java)</IC>. Avec Compose,
                elle est rare : on passe d'un écran à l'autre avec Navigation Compose.
            </p>
            <p>
                Une intention <strong>implicite</strong> décrit une action : envoyer, voir, insérer… Le système trouve
                l'application qui sait la faire. On s'en sert pour partager, préparer un courriel, ajouter un événement à
                l'agenda, ouvrir le navigateur ou une carte.
            </p>
        </section>

        <section>
            <h2>Partager une tâche : ACTION_SEND</h2>
            <ul>
                <li><IC>type</IC> donne le type MIME du contenu, ici <IC>text/plain</IC>.</li>
                <li><IC>EXTRA_TEXT</IC> et <IC>EXTRA_SUBJECT</IC> portent le contenu.</li>
                <li><IC>createChooser</IC> affiche toujours le sélecteur d'applications, même si l'utilisateur a choisi une application par défaut.</li>
            </ul>
            <CodeBlock language="kotlin">{
`fun intentionPartager(t: Tache): Intent {
    val envoi = Intent(Intent.ACTION_SEND).apply {
        type = "text/plain"
        putExtra(Intent.EXTRA_SUBJECT, t.titre)
        putExtra(Intent.EXTRA_TEXT, "À faire : \${t.titre} (échéance : \${t.echeance})")
    }
    return Intent.createChooser(envoi, "Partager la tâche")
}`
}</CodeBlock>
            <Figure
                src={imgPartage}
                alt="Feuille de partage d'Android en bas de l'écran. Titre : « Partage de texte ». Un encadré montre le texte « À faire : Réviser les intentions (échéance : vendredi) » avec un bouton pour le copier. En dessous, les applications proposées : Partage rapide, Messages, Gmail, Disque et Chrome."
                caption="La feuille de partage du système. Elle affiche « Partage de texte » à la place du titre passé à createChooser."
                source="Émulateur Android, projet d'exemple du cours"
                width="24rem" />
        </section>

        <section>
            <h2>Courriel, agenda, Web</h2>
            <p>Une intention réunit une action, des données et des extras :</p>
            <ul>
                <li><IC>ACTION_SENDTO</IC> avec <IC>mailto:</IC> ne propose que les applications de courriel ;</li>
                <li><IC>ACTION_INSERT</IC> avec <IC>CalendarContract</IC> ouvre un nouvel événement prérempli ;</li>
                <li><IC>ACTION_VIEW</IC> avec une URL ouvre le navigateur.</li>
            </ul>
            <CodeBlock language="kotlin">{
`fun intentionCourriel(t: Tache, destinataire: String = "enseignant@collegelacite.ca") =
    Intent(Intent.ACTION_SENDTO, "mailto:".toUri()).apply {
        putExtra(Intent.EXTRA_EMAIL, arrayOf(destinataire))
        putExtra(Intent.EXTRA_SUBJECT, "Tâche : \${t.titre}")
    }

fun intentionCalendrier(t: Tache) =
    Intent(Intent.ACTION_INSERT, CalendarContract.Events.CONTENT_URI).apply {
        putExtra(CalendarContract.Events.TITLE, t.titre)
        putExtra(CalendarContract.EXTRA_EVENT_ALL_DAY, true)
    }

fun intentionSiteWeb(url: String) = Intent(Intent.ACTION_VIEW, url.toUri())`
}</CodeBlock>
            <ColoredBox title="Attention">
                <IC>EXTRA_EMAIL</IC> attend un <strong>tableau</strong> d'adresses, même pour un seul destinataire :
                <IC>arrayOf(destinataire)</IC>. Une simple <IC>String</IC> est ignorée par l'application de courriel.
            </ColoredBox>
        </section>

        <section>
            <h2>Lancer sans planter</h2>
            <p>
                Si aucune application ne sait répondre à l'intention, <IC>startActivity</IC> lance une
                <IC>ActivityNotFoundException</IC>. On l'attrape, et on informe l'utilisateur avec une <IC>Snackbar</IC>.
                Le <IC>Context</IC> vient de <IC>LocalContext.current</IC>, dans le composable avec état seulement.
            </p>
            <CodeBlock language="kotlin">{
`fun Context.lancer(intention: Intent): Boolean =
    try {
        startActivity(intention)
        true
    } catch (e: ActivityNotFoundException) {
        false
    }

@Composable
fun EcranTaches() {
    val context = LocalContext.current
    val snackbar = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()

    EcranTachesContenu(
        // …
        onCourriel = { t ->
            if (!context.lancer(intentionCourriel(t)))
                scope.launch { snackbar.showSnackbar("Aucune application ne peut faire cette action") }
        }
    )
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Tester une intention</h2>
            <p>
                <IC>Intent</IC> et <IC>Uri</IC> sont des classes d'Android : dans un simple test JUnit, elles n'existent pas,
                et le test échoue. Robolectric les fournit sur la JVM. On vérifie alors l'action, les données et les extras
                de l'intention, sans lancer d'émulateur.
            </p>
            <CodeBlock language="kotlin">{
`@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class IntentionsTest {
    @Test fun courriel() {
        val i = intentionCourriel(tachesExemple()[0])
        assertEquals(Intent.ACTION_SENDTO, i.action)
        assertEquals("mailto", i.data?.scheme)
        assertArrayEquals(
            arrayOf("enseignant@collegelacite.ca"),
            i.getStringArrayExtra(Intent.EXTRA_EMAIL)
        )
    }
}`
}</CodeBlock>
        </section>
    </>
}
