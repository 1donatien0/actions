import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import { File, FileExplorer, Folder } from "@/components/FileExplorer";
import IC from "@/components/InlineCode";
import Kbd from "@/components/KeyboardKey";

import imgSdkManager from "@/public/img/module-1/sdk-manager.jpg";
import imgDeviceManager from "@/public/img/module-1/device-manager.jpg";
import imgMateriel from "@/public/img/module-1/appareil-virtuel-materiel.jpg";
import imgImageSysteme from "@/public/img/module-1/appareil-virtuel-image-systeme.jpg";
import imgGabarit from "@/public/img/module-1/gabarit-empty-activity.jpg";
import imgConfiguration from "@/public/img/module-1/configuration-projet.jpg";
import imgInterface from "@/public/img/module-1/interface-android-studio.jpg";
import imgVueAndroid from "@/public/img/module-1/vue-android-projet.jpg";
import imgLancer from "@/public/img/module-1/lancer-application.jpg";
import imgLogcat from "@/public/img/module-1/logcat.jpg";
import imgErreur from "@/public/img/module-1/erreur-compilation.jpg";
import imgDebogueur from "@/public/img/module-1/debogueur.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Android Studio et le premier projet",
    description: "Installer Android Studio, créer un appareil virtuel Pixel, créer un premier projet Compose, puis l'exécuter et le déboguer.",
    keywords: ["android studio", "sdk manager", "device manager", "émulateur", "compose", "logcat", "débogueur", "surface"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Installer l'atelier</h2>
            <ol>
                <li>Téléchargez la version stable d'Android Studio sur developer.android.com.</li>
                <li>Pendant l'installation, acceptez le SDK Android et l'émulateur.</li>
                <li>Dans le <strong>SDK Manager</strong>, vérifiez que la plateforme Android 15 (API 35) est installée.</li>
                <li>Dans le <strong>Device Manager</strong>, créez un appareil virtuel <strong>Pixel</strong> avec l'API 35.</li>
                <li>
                    Sous Windows, si l'émulateur refuse de démarrer, activez la virtualisation matérielle
                    dans les paramètres du BIOS ou de l'UEFI.
                </li>
            </ol>
            <ColoredBox title="Bonnes pratiques">
                Placez le dossier de vos projets hors de OneDrive ou iCloud. Nommez vos projets sans espaces
                ni accents. Gardez l'émulateur ouvert pendant toute la séance : il est long à démarrer.
            </ColoredBox>
        </section>

        <section>
            <h2>Le SDK Manager</h2>
            <p>
                Ouvrez le menu <strong>Settings</strong> sous Windows, ou <strong>Android Studio › Settings</strong>
                sous macOS, puis <strong>Languages &amp; Frameworks › Android SDK</strong>.
            </p>
            <ul>
                <li>Dans l'onglet <strong>SDK Platforms</strong>, cochez Android 15 (API 35).</li>
                <li>Dans l'onglet <strong>SDK Tools</strong>, vérifiez que <strong>Android Emulator</strong> et <strong>Platform-Tools</strong> sont installés.</li>
                <li>Cliquez sur <strong>Apply</strong>, puis sur <strong>OK</strong>.</li>
            </ul>
            <Figure
                src={imgSdkManager}
                alt="Fenêtre des préférences d'Android Studio, page Android SDK. L'onglet SDK Tools est ouvert et liste les outils installés, dont Android Emulator et Android SDK Platform-Tools."
                caption="L'onglet SDK Tools du SDK Manager." />
        </section>

        <section>
            <h2>Le Device Manager</h2>
            <p>
                Ouvrez-le avec <strong>View › Tool Windows › Device Manager</strong>. La liste montre les appareils
                virtuels et les appareils physiques branchés. Le bouton <strong>+</strong> ajoute un appareil virtuel,
                et le triangle <strong>Start</strong> démarre l'émulateur.
            </p>
            <Figure
                src={imgDeviceManager}
                alt="Fenêtre Device Manager listant six appareils virtuels, chacun avec son niveau d'API, son type Virtual et un bouton triangulaire pour le démarrer."
                caption="La liste des appareils dans le Device Manager."
                width="40rem" />
        </section>

        <section>
            <h2>Créer un appareil virtuel</h2>
            <p>
                Dans le Device Manager, cliquez sur <strong>+ › Create Virtual Device</strong>.
                Choisissez la catégorie <strong>Phone</strong>, puis un Pixel, par exemple le Pixel 8.
                Cliquez sur <strong>Next</strong>.
            </p>
            <Figure
                src={imgMateriel}
                alt="Assistant Virtual Device Configuration, étape Select Hardware. La catégorie Phone est sélectionnée, avec une liste de modèles Pixel, leur taille d'écran, leur résolution et leur densité."
                caption="Étape 1 : choisir le matériel." />
            <p>
                Dans l'onglet <strong>Recommended</strong>, choisissez l'image système de l'API 35.
                Si elle n'est pas encore installée, téléchargez-la avec la flèche ↓ à côté de son nom.
                Cliquez sur <strong>Next</strong>, nommez l'appareil, puis cliquez sur <strong>Finish</strong>.
                Démarrez ensuite l'émulateur depuis le Device Manager.
            </p>
            <Figure
                src={imgImageSysteme}
                alt="Assistant Virtual Device Configuration, étape System Image. L'onglet Recommended liste les images système par niveau d'API ; les images non installées ont une flèche de téléchargement."
                caption="Étape 2 : choisir l'image système." />
        </section>

        <section>
            <h2>Créer le projet : le gabarit</h2>
            <p>
                Choisissez <strong>File › New › New Project…</strong>, puis la catégorie
                <strong> Phone and Tablet</strong>. Sélectionnez <strong>Empty Activity</strong> : c'est le gabarit
                Compose. Cliquez sur <strong>Next</strong>.
            </p>
            <Figure
                src={imgGabarit}
                alt="Fenêtre New Project, catégorie Phone and Tablet. Plusieurs gabarits sont proposés, dont No Activity, Empty Activity et Empty Views Activity."
                caption="Le choix du gabarit dans la fenêtre New Project." />
            <ColoredBox title="Attention">
                Ne choisissez pas <strong>Empty Views Activity</strong> : c'est le gabarit des interfaces en XML.
            </ColoredBox>
        </section>

        <section>
            <h2>Créer le projet : la configuration</h2>
            <ul>
                <li><strong>Name</strong> : <IC>Labo01_Bonjour_#######</IC>. Les dièses sont remplacés par votre matricule.</li>
                <li><strong>Package name</strong> : <IC>com.collegelacite.bonjour</IC>.</li>
                <li><strong>Save location</strong> : un dossier sur le disque local, hors de OneDrive.</li>
                <li><strong>Minimum SDK</strong> : API 26 (Android 8.0).</li>
            </ul>
            <p>
                Cliquez sur <strong>Finish</strong> et attendez la fin de la synchronisation Gradle avant de toucher au code.
            </p>
            <Figure
                src={imgConfiguration}
                alt="Fenêtre New Project, gabarit Empty Activity. Name : Labo01_Bonjour_1234567 ; Package name : com.collegelacite.bonjour ; Save location : un dossier AndroidStudioProjects ; Minimum SDK : API 26 (Oreo, Android 8.0), soit environ 99,1 % des appareils."
                caption="La configuration du projet, avec un matricule fictif."
                source="Android Studio, projet d'exemple du cours"
                width="44rem" />
            <p>
                Vous pouvez aussi ouvrir le projet de départ <IC>labo01-premier-projet</IC> avec
                <strong> File › Open</strong>. Il compile déjà : lancez-le une fois avant de le modifier.
            </p>
        </section>

        <section>
            <h2>L'interface d'Android Studio</h2>
            <Figure
                src={imgInterface}
                alt="Fenêtre principale d'Android Studio avec un projet ouvert. Six zones sont numérotées : la barre d'outils, la barre de navigation, l'éditeur de code, les deux barres des fenêtres d'outils sur les côtés, les fenêtres d'outils comme Project et Debug, et la barre d'état en bas."
                caption="Les six zones de la fenêtre principale." />
            <ol>
                <li><strong>Barre d'outils</strong> : exécuter l'application et ouvrir les outils.</li>
                <li><strong>Barre de navigation</strong> : se déplacer dans les dossiers et les fichiers du projet.</li>
                <li><strong>Éditeur</strong> : écrire le code et voir l'aperçu Compose.</li>
                <li><strong>Barres des fenêtres d'outils</strong> : ouvrir ou fermer les fenêtres d'outils.</li>
                <li><strong>Fenêtres d'outils</strong> : Project, Logcat, Build, Debug…</li>
                <li><strong>Barre d'état</strong> : messages et progression des tâches.</li>
            </ol>
        </section>

        <section>
            <h2>La structure d'un projet</h2>
            <p>
                Ouvrez la fenêtre <strong>Project</strong> avec <Kbd>Alt</Kbd> + <Kbd>1</Kbd>, ou <Kbd>⌘</Kbd> + <Kbd>1</Kbd> sous macOS,
                puis choisissez la vue <strong>Android</strong> dans la liste du haut. Voici le projet Bonjour dans cette vue :
            </p>
            <FileExplorer>
                <Folder name="app">
                    <Folder name="manifests">
                        <File name="AndroidManifest.xml" />
                    </Folder>
                    <Folder name="kotlin+java">
                        <Folder name="com.collegelacite.bonjour">
                            <File name="MainActivity.kt" highlight />
                            <Folder name="ui/theme">
                                <File name="Color.kt" />
                                <File name="Theme.kt" />
                                <File name="Type.kt" />
                            </Folder>
                        </Folder>
                    </Folder>
                    <Folder name="res">
                        <Folder name="drawable" />
                        <Folder name="mipmap" />
                        <Folder name="values">
                            <File name="strings.xml" />
                        </Folder>
                    </Folder>
                </Folder>
                <Folder name="Gradle Scripts">
                    <File name="build.gradle.kts (Module :app)" />
                    <File name="libs.versions.toml" />
                </Folder>
            </FileExplorer>
            <ul>
                <li><IC>MainActivity.kt</IC> : le point d'entrée de l'application.</li>
                <li><IC>ui/theme</IC> : les couleurs et la typographie Material 3.</li>
                <li><IC>res</IC> : les ressources, comme les textes, les images et les icônes.</li>
                <li><IC>AndroidManifest.xml</IC> : déclare l'application et ses activités.</li>
                <li><IC>build.gradle.kts</IC> : la configuration de compilation.</li>
            </ul>
            <Figure
                src={imgVueAndroid}
                alt="Fenêtre Project en vue Android. Le module app contient les dossiers manifests, java, kotlin+java et res ; plus bas, le groupe Gradle Scripts liste les fichiers build.gradle.kts."
                caption="La vue Android d'un projet plus gros que le nôtre : l'organisation est la même."
                width="28rem" />
        </section>

        <section>
            <h2>MainActivity : le point d'entrée</h2>
            <p>
                Une <strong>activité</strong> représente un écran de l'application. Dans <IC>onCreate</IC>,
                l'appel <IC>setContent {"{ }"}</IC> remplace le layout XML : on y décrit l'interface.
                <IC>Greeting</IC> est une fonction <IC>@Composable</IC>, et <IC>@Preview</IC> l'affiche dans
                l'éditeur, sans lancer l'émulateur.
            </p>
            <CodeBlock language="kotlin">{
`class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            BonjourTheme {
                Greeting(nom = "Android")
            }
        }
    }
}

@Composable
fun Greeting(nom: String, modifier: Modifier = Modifier) {
    Text(text = "Bonjour $nom!", modifier = modifier)
}

@Preview(showBackground = true)
@Composable
fun GreetingPreview() {
    BonjourTheme { Greeting("Android") }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>Lancer l'application</h2>
            <p>
                Choisissez l'appareil dans la liste de la barre d'outils, avec la configuration <strong>app</strong>.
                Cliquez sur <strong>Run</strong>, le triangle vert, ou utilisez <Kbd>Maj</Kbd> + <Kbd>F10</Kbd>
                (<Kbd>⌃</Kbd> + <Kbd>R</Kbd> sous macOS). Run compile l'application et l'installe sur l'appareil.
                Le bouton <strong>Debug</strong>, juste à côté, la lance avec le débogueur.
            </p>
            <Figure
                src={imgLancer}
                alt="Barre d'outils d'Android Studio avec la liste des appareils ouverte, la configuration app, puis les boutons Run et Debug."
                caption="Le choix de l'appareil et les boutons Run et Debug."
                width="36rem" />
        </section>

        <section>
            <h2>Écrire dans le Logcat</h2>
            <p>
                <IC>Log.d(TAG, message)</IC> écrit une ligne dans le journal de l'appareil. Dans <IC>MainActivity</IC>,
                déclarez une constante <IC>TAG</IC> et notez l'appel de <IC>onCreate</IC>.
            </p>
            <CodeBlock language="kotlin">{
`private const val TAG = "MainActivity"

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Log.d(TAG, "onCreate a été appelée")
        setContent { /* ... */ }
    }
}`
}</CodeBlock>
            <p>
                Ouvrez la fenêtre avec <strong>View › Tool Windows › Logcat</strong>, puis tapez <IC>tag:MainActivity</IC>
                dans le champ de filtre. Chaque ligne affiche l'heure, le tag, le niveau
                (<strong>D</strong>, <strong>I</strong>, <strong>W</strong> ou <strong>E</strong>) et le message.
                En cas de plantage, cherchez la ligne <IC>FATAL EXCEPTION</IC>, en rouge.
            </p>
            <Figure
                src={imgLogcat}
                alt="Fenêtre Logcat avec un champ de filtre en haut et une liste de lignes de journal, chacune avec la date, l'heure, le tag, le niveau et le message."
                caption="La fenêtre Logcat." />
        </section>

        <section>
            <h2>Lire une erreur de compilation</h2>
            <p>
                Quand la compilation échoue, la fenêtre <strong>Build</strong> s'ouvre en bas. À gauche, elle montre
                la tâche Gradle en échec. À droite, elle affiche le message d'erreur, avec le fichier et la ligne.
                Cliquez sur le lien pour aller directement à la ligne fautive.
            </p>
            <Figure
                src={imgErreur}
                alt="Fenêtre Build. À gauche, la liste des tâches Gradle, dont compileDebugKotlin en erreur. À droite, le message Unresolved reference avec un lien vers MainActivity.kt, ligne 13."
                caption="Une erreur « Unresolved reference » dans la fenêtre Build." />
        </section>

        <section>
            <h2>Déboguer avec un point d'arrêt</h2>
            <ol>
                <li>Cliquez dans la marge, à gauche d'une ligne : un point rouge apparaît.</li>
                <li>Lancez l'application avec <strong>Debug</strong> au lieu de Run.</li>
                <li>L'exécution s'arrête sur la ligne. Le volet <strong>Variables</strong> montre les valeurs actuelles.</li>
                <li>
                    <strong>Step Over</strong> (<Kbd>F8</Kbd>) passe à la ligne suivante ;
                    <strong> Resume</strong> (<Kbd>F9</Kbd>) reprend l'exécution.
                </li>
            </ol>
            <Figure
                src={imgDebogueur}
                alt="Fenêtre Debug. En haut, les boutons de contrôle de l'exécution ; à gauche, la pile d'appels ; à droite, le volet des variables avec leurs valeurs actuelles."
                caption="La fenêtre Debug, arrêtée sur un point d'arrêt." />
        </section>

        <section>
            <h2>Le premier écran Compose</h2>
            <p>
                Pour le laboratoire 1, l'écran est une <IC>Surface</IC> de couleur <IC>primaryContainer</IC>.
                Dans <IC>Presentation</IC>, une <IC>Column</IC> contient deux <IC>Text</IC> :
                « Bonjour, je m'appelle … » avec votre nom complet, puis le nom du cours.
            </p>
            <ColoredBox title="À retenir">
                Exécutez l'application sur l'émulateur. La capture de l'écran et celle du Logcat
                font partie de la remise du laboratoire 1.
            </ColoredBox>
        </section>
    </>
}
