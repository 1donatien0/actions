import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgParcours from "@/public/img/module-9/parcours-permission.jpg";
import imgPermission from "@/public/img/module-9/permission-notifications.jpg";
import imgNotification from "@/public/img/module-9/notification-rappel.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Permissions et notifications",
    description: "Permissions normales et à l'exécution, parcours recommandé, RequestPermission dans Compose, canal et notification, et sélecteur de photos sans permission.",
    keywords: ["permissions", "POST_NOTIFICATIONS", "rememberLauncherForActivityResult", "RequestPermission", "notification", "NotificationChannel", "PickVisualMedia"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Deux sortes de permissions</h2>
            <p>
                Les permissions <strong>normales</strong> sont déclarées dans le manifeste et accordées à l'installation,
                sans aucun dialogue. C'est le cas d'<IC>INTERNET</IC> ou de <IC>VIBRATE</IC>.
            </p>
            <p>
                Les permissions <strong>à l'exécution</strong>, dites dangereuses, touchent à la vie privée de l'utilisateur.
                Elles sont déclarées dans le manifeste, puis demandées pendant l'utilisation : la caméra, la localisation,
                ou <IC>POST_NOTIFICATIONS</IC> depuis Android 13. L'utilisateur peut les refuser, et les retirer plus tard
                dans les paramètres.
            </p>
        </section>

        <section>
            <h2>Le parcours recommandé</h2>
            <ol>
                <li>Déclarer la permission dans le manifeste.</li>
                <li>Concevoir l'écran pour que le besoin soit évident.</li>
                <li>Attendre que l'utilisateur fasse l'action qui demande la permission, et la demander à ce moment-là, jamais au démarrage.</li>
                <li>Si la permission est déjà accordée, agir tout de suite.</li>
                <li>Sinon, si le système le conseille, expliquer d'abord pourquoi l'application en a besoin.</li>
                <li>Demander la permission : le système affiche son dialogue.</li>
                <li>Si l'utilisateur accepte, agir ; s'il refuse, l'application continue, avec moins de fonctions.</li>
            </ol>
            <Figure
                src={imgParcours}
                alt="Organigramme en anglais du parcours de demande d'une permission : déclarer la permission dans le manifeste, concevoir une interface claire, attendre l'action de l'utilisateur, vérifier si la permission est déjà accordée ; sinon, afficher une explication si nécessaire, puis demander la permission ; enfin, accéder à la fonction si elle est accordée, ou continuer avec moins de fonctions si elle est refusée."
                caption="Le parcours de demande d'une permission, étape par étape." />
        </section>

        <section>
            <h2>RequestPermission dans Compose</h2>
            <ul>
                <li><IC>rememberLauncherForActivityResult</IC> reçoit un contrat, ici <IC>RequestPermission()</IC>, et un callback.</li>
                <li>Le callback reçoit <IC>true</IC> si la permission est accordée.</li>
                <li><IC>shouldShowRequestPermissionRationale</IC> indique s'il faut d'abord expliquer.</li>
            </ul>
            <CodeBlock language="kotlin">{
`@Composable
fun BoutonRappel(livre: Livre) {
    val context = LocalContext.current
    val activite = LocalActivity.current
    var message by remember { mutableStateOf<String?>(null) }
    var explication by remember { mutableStateOf(false) }

    val demanderPermission = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { accordee ->
        message = if (accordee) { afficherRappel(context, livre); "Rappel créé" }
                  else "Permission refusée : impossible d'afficher le rappel"
    }

    fun rappel() = when {
        peutNotifier(context) -> afficherRappel(context, livre)
        activite != null && ActivityCompat.shouldShowRequestPermissionRationale(
            activite, Manifest.permission.POST_NOTIFICATIONS) -> explication = true
        else -> demanderPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
    }

    Button(onClick = { rappel() }) { Text("Me rappeler de rendre ce livre") }
    message?.let { Text(it) }
    // Si explication vaut true : un dialogue explique le besoin, puis appelle demanderPermission.launch(…)
}`
}</CodeBlock>
            <ColoredBox title="À retenir">
                <IC>peutNotifier()</IC> vérifie si la permission est déjà accordée, avec
                <IC>ContextCompat.checkSelfPermission</IC>. Avant Android 13, la permission <IC>POST_NOTIFICATIONS</IC>
                n'existe pas : les notifications sont alors toujours permises.
            </ColoredBox>
            <Figure
                src={imgPermission}
                alt="Boîte de dialogue du système : une icône de cloche, puis la question « Autoriser Bibliothèque à vous envoyer des notifications? », avec les boutons « Autoriser » et « Ne pas autoriser »."
                caption="La boîte de dialogue qu'affiche demanderPermission.launch(POST_NOTIFICATIONS), sur Android 13 et plus."
                source="Émulateur Android, projet d'exemple du cours"
                width="22rem" />
        </section>

        <section>
            <h2>Canal et notification</h2>
            <ul>
                <li>Depuis Android 8, chaque type de notification appartient à un <strong>canal</strong>, que l'utilisateur peut régler.</li>
                <li><IC>NotificationCompat</IC> reste compatible avec les anciennes versions d'Android.</li>
                <li>Une petite icône monochrome est obligatoire.</li>
                <li>On vérifie la permission avant d'appeler <IC>notify()</IC>.</li>
            </ul>
            <CodeBlock language="kotlin">{
`fun creerCanal(context: Context) {
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        val canal = NotificationChannel(CANAL_RAPPELS, "Rappels de retour",
            NotificationManager.IMPORTANCE_DEFAULT)
        context.getSystemService(NotificationManager::class.java)
            .createNotificationChannel(canal)
    }
}

// Dans afficherRappel(context, livre), après avoir vérifié la permission
val notification = NotificationCompat.Builder(context, CANAL_RAPPELS)
    .setSmallIcon(R.drawable.ic_rappel)
    .setContentTitle("Retour de livre")
    .setContentText("Pensez à rendre « \${livre.titre} »")
    .setAutoCancel(true)
    .build()

NotificationManagerCompat.from(context).notify(livre.id, notification)`
}</CodeBlock>
            <Figure
                src={imgNotification}
                alt="Volet des notifications d'Android. Sous les réglages rapides, une notification de l'application Bibliothèque, « Maintenant » : titre « Retour de livre », texte « Pensez à rendre « Le Survenant » ». En dessous, le bouton « Tout effacer »."
                caption="La notification dans le volet : le nom de l'application, le titre et le texte définis avec NotificationCompat."
                source="Émulateur Android, projet d'exemple du cours"
                width="24rem" />
        </section>

        <section>
            <h2>Sans permission : le sélecteur de photos</h2>
            <p>
                Le sélecteur de photos du système (<IC>PickVisualMedia</IC>) ne demande aucune permission de stockage :
                c'est l'utilisateur qui choisit, et l'application ne reçoit que l'<IC>Uri</IC> de la photo choisie.
                Coil l'affiche ensuite avec <IC>AsyncImage</IC>, comme au <Link href="/module-8/recherche-coil">module 8</Link>.
            </p>
            <CodeBlock language="kotlin">{
`@Composable
fun ChoixCouverture() {
    var couverture by rememberSaveable { mutableStateOf<Uri?>(null) }
    val choisirPhoto = rememberLauncherForActivityResult(
        ActivityResultContracts.PickVisualMedia()
    ) { uri -> if (uri != null) couverture = uri }

    OutlinedButton(onClick = {
        choisirPhoto.launch(
            PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)
        )
    }) { Text("Choisir une photo de couverture") }

    AsyncImage(model = couverture ?: R.drawable.couverture, contentDescription = "Couverture")
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>Une intention explicite nomme une classe ; une intention implicite décrit une action.</li>
                <li><IC>ACTION_SEND</IC> et <IC>createChooser</IC> pour partager.</li>
                <li><IC>SENDTO</IC> avec <IC>mailto:</IC>, <IC>INSERT</IC> pour l'agenda, <IC>VIEW</IC> pour une URL.</li>
                <li>Les permissions normales et les permissions à l'exécution.</li>
                <li>Déclarer, demander au bon moment, expliquer, accepter le refus.</li>
                <li><IC>rememberLauncherForActivityResult(RequestPermission())</IC>.</li>
            </ul>
            <p>
                Les intentions sont détaillées dans les notes sur les <Link href="/module-9/intentions">intentions</Link>.
            </p>
        </section>
    </>
}
