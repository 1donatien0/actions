import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgScaffold from "@/public/img/module-4/scaffold-apercu.jpg";
import imgDialogueSnackbar from "@/public/img/module-4/dialogue-snackbar-apercu.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Scaffold et Material 3",
    description: "Structurer un écran avec Scaffold, TopAppBar et bouton flottant, afficher une Snackbar avec Annuler, confirmer avec AlertDialog et utiliser le thème Material 3.",
    keywords: ["scaffold", "topappbar", "floatingactionbutton", "snackbar", "alertdialog", "material 3", "thème", "mode sombre"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>La structure d'un écran : Scaffold</h2>
            <p>
                <IC>Scaffold</IC> prévoit un emplacement pour chaque élément de l'écran : <IC>topBar</IC>,
                <IC>bottomBar</IC>, <IC>floatingActionButton</IC> et <IC>snackbarHost</IC>. On utilise un
                <IC>Scaffold</IC> par écran.
            </p>
            <p>
                Le contenu reçoit un <IC>innerPadding</IC>, la place occupée par les barres. Il faut l'appliquer,
                sinon le début de la liste passe sous la barre du haut.
            </p>
            <CodeBlock language="kotlin">{
`@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun EcranTaches(taches: List<Tache>) {
    Scaffold(
        topBar = {
            TopAppBar(title = { Text("Mes tâches") })
        },
        floatingActionButton = {
            FloatingActionButton(onClick = { /* ajouter */ }) {
                Icon(Icons.Default.Add, contentDescription = "Ajouter une tâche")
            }
        }
    ) { innerPadding ->
        ListeTaches(
            taches = taches,
            modifier = Modifier.padding(innerPadding)
        )
    }
}`
}</CodeBlock>
            <ColoredBox title="L'annotation OptIn">
                <IC>TopAppBar</IC> est encore marquée expérimentale dans Material 3. Android Studio demande alors
                <IC>@OptIn(ExperimentalMaterial3Api::class)</IC> sur la fonction : ce n'est pas une erreur de votre code.
            </ColoredBox>
            <Figure
                src={imgScaffold}
                alt="Aperçu d'un écran Scaffold : la barre du haut « Mes tâches », une liste de quatre tâches avec une icône de corbeille chacune, et un bouton flottant + en bas à droite."
                caption="Le Scaffold : la TopAppBar en haut, la liste au milieu, le FloatingActionButton en bas à droite."
                source="Android Studio, projet d'exemple du cours"
                width="22rem" />
        </section>

        <section>
            <h2>Snackbar avec Annuler</h2>
            <ul>
                <li><IC>SnackbarHostState</IC> se mémorise avec <IC>remember</IC>, et se branche sur <IC>snackbarHost</IC>.</li>
                <li><IC>showSnackbar</IC> est une fonction <IC>suspend</IC> : on l'appelle dans une coroutine.</li>
                <li><IC>rememberCoroutineScope()</IC> fournit cette coroutine.</li>
                <li>Le résultat indique si l'utilisateur a cliqué sur l'action « Annuler ».</li>
            </ul>
        </section>

        <section>
            <h2>Confirmer avec AlertDialog</h2>
            <p>
                Le dialogue s'affiche selon un état. Ici, <IC>aSupprimer</IC> vaut <IC>null</IC> tant qu'aucune
                tâche n'est choisie ; dès qu'il contient une tâche, le dialogue apparaît. <IC>onDismissRequest</IC>
                réagit à un clic à l'extérieur ou au bouton Retour. Les boutons de confirmation et d'annulation
                sont explicites.
            </p>
            <p>L'exemple suivant réunit le <IC>Scaffold</IC>, le dialogue et la <IC>Snackbar</IC> :</p>
            <CodeBlock language="kotlin">{
`@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun EcranTaches(taches: SnapshotStateList<Tache>) {
    val snackbar = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()
    var aSupprimer by remember { mutableStateOf<Tache?>(null) }

    fun supprimer(t: Tache) {
        val index = taches.indexOf(t)
        taches.remove(t)
        scope.launch {
            val r = snackbar.showSnackbar(
                message = "Tâche supprimée",
                actionLabel = "Annuler",
                duration = SnackbarDuration.Short
            )
            if (r == SnackbarResult.ActionPerformed) taches.add(index, t)
        }
    }

    Scaffold(
        topBar = { TopAppBar(title = { Text("Mes tâches") }) },
        snackbarHost = { SnackbarHost(snackbar) }
    ) { innerPadding ->
        ListeTaches(
            taches = taches,
            onSupprimer = { aSupprimer = it },
            modifier = Modifier.padding(innerPadding)
        )
    }

    aSupprimer?.let { t ->
        AlertDialog(
            onDismissRequest = { aSupprimer = null },
            title = { Text("Supprimer la tâche ?") },
            text = { Text("« \${t.titre} » sera retirée de la liste.") },
            confirmButton = {
                TextButton(onClick = { supprimer(t); aSupprimer = null }) {
                    Text("Supprimer")
                }
            },
            dismissButton = {
                TextButton(onClick = { aSupprimer = null }) { Text("Annuler") }
            }
        )
    }
}`
}</CodeBlock>
            <ColoredBox title="À retenir">
                Trois gestes distincts : le bouton supprimer choisit la tâche, le dialogue confirme,
                et la <IC>Snackbar</IC> permet d'annuler. On retient la position de la tâche avant de la retirer,
                pour la remettre exactement à sa place.
            </ColoredBox>
            <Figure
                src={imgDialogueSnackbar}
                alt="Deux états du même écran. À gauche, un dialogue « Supprimer la tâche ? » indique que « Préparer le quiz » sera retirée de la liste, avec les boutons Annuler et Supprimer. À droite, la tâche a disparu et une Snackbar « Tâche supprimée » avec l'action Annuler s'affiche en bas."
                caption="L'exemple en mode interactif : le dialogue de confirmation, puis la Snackbar après la suppression."
                source="Android Studio, projet d'exemple du cours"
                width="40rem" />
        </section>

        <section>
            <h2>Le thème Material 3</h2>
            <p>
                Le thème se trouve dans <IC>ui/theme</IC> : <IC>Color.kt</IC>, <IC>Type.kt</IC> et <IC>Theme.kt</IC>.
                Il définit un <IC>ColorScheme</IC> clair et un sombre, avec des rôles comme <IC>primary</IC>,
                <IC>secondary</IC> ou <IC>surface</IC>. L'outil Material Theme Builder génère une palette complète
                à partir d'une couleur.
            </p>
            <p>
                Utilisez toujours <IC>MaterialTheme.colorScheme</IC> et <IC>MaterialTheme.typography</IC>, jamais
                une couleur codée en dur : un blanc ou un noir écrit à la main reste faux dans un des deux modes.
                Sur Android 12 et plus, la couleur dynamique fait même suivre au thème les couleurs du fond d'écran.
            </p>
            <ColoredBox title="Accessibilité">
                Le texte doit avoir un contraste suffisant, d'au moins 4,5:1 avec son fond. Testez chaque écran
                en mode sombre, puis avec une grande taille de police : rien ne doit être coupé ni illisible.
            </ColoredBox>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li><IC>LazyColumn</IC> ne compose que ce qui est visible.</li>
                <li><IC>item</IC> et <IC>items</IC> décrivent le contenu de la liste.</li>
                <li><IC>key</IC> : une clé stable par élément.</li>
                <li><IC>Scaffold</IC> : <IC>topBar</IC>, bouton flottant, <IC>snackbarHost</IC> et <IC>innerPadding</IC>.</li>
                <li><IC>TopAppBar</IC> et <IC>FloatingActionButton</IC>.</li>
                <li><IC>showSnackbar</IC> dans une coroutine, avec l'action Annuler.</li>
            </ul>
            <p>
                Les listes et les grilles sont détaillées dans les notes sur
                les <Link href="/module-4/listes">listes paresseuses</Link>.
            </p>
        </section>
    </>
}
