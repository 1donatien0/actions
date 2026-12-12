import Link from "next/link";

import CodeBlock from "@/components/CodeBlock";
import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgCreerCle from "@/public/img/module-10/creer-cle.jpg";
import imgGenererBundle from "@/public/img/module-10/generer-bundle.jpg";
import imgAnalyser from "@/public/img/module-10/analyser-apk.jpg";
import imgSignaturePlay from "@/public/img/module-10/signature-google-play.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Préparer la publication",
    description: "Variantes debug et release, identité de l'application, R8 et signature avec keystore.properties, clé de téléversement, bundle signé, APK Analyzer et fiche Google Play.",
    keywords: ["release", "applicationId", "versionCode", "R8", "signature", "keystore", "app bundle", "google play"],
    group: "notes"
}

export default function Page() {
    return <>
        <section>
            <h2>Deux variantes : debug et release</h2>
            <p>
                La même application se compile de deux façons. La variante <strong>debug</strong> est débogable et non
                optimisée ; elle est signée automatiquement avec une clé de débogage. C'est celle du développement.
            </p>
            <p>
                La variante <strong>release</strong> est optimisée et réduite par R8, et signée avec <em>votre</em> clé.
                C'est la seule que Google Play accepte.
            </p>
        </section>

        <section>
            <h2>L'identité de l'application : defaultConfig</h2>
            <ul>
                <li><IC>applicationId</IC> : l'identifiant unique de l'application sur Google Play. Il est définitif.</li>
                <li><IC>namespace</IC> : le paquet du code. Il peut différer de l'<IC>applicationId</IC>.</li>
                <li><IC>versionCode</IC> : un entier, à augmenter à chaque publication.</li>
                <li><IC>versionName</IC> : la version affichée à l'utilisateur, comme <IC>1.0.0</IC>.</li>
            </ul>
            <CodeBlock language="gradle">{
`android {
    namespace = "com.collegelacite.labo20"

    defaultConfig {
        applicationId = "ca.collegelacite.bibliotheque"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }
}`
}</CodeBlock>
        </section>

        <section>
            <h2>R8 et signature</h2>
            <ul>
                <li><IC>isMinifyEnabled</IC> : R8 retire et renomme le code inutile.</li>
                <li><IC>isShrinkResources</IC> : retire aussi les ressources inutiles.</li>
                <li>
                    Les classes lues par réflexion, comme les DTO convertis depuis le JSON, ont besoin d'une règle
                    <IC>-keep</IC> dans <IC>proguard-rules.pro</IC>, sinon R8 les renomme et la conversion échoue.
                </li>
                <li>Les mots de passe de la clé vont dans <IC>keystore.properties</IC>, jamais dans Git.</li>
            </ul>
            <CodeBlock language="gradle">{
`// app/build.gradle.kts
val proprietesSignature = Properties().apply {
    val f = rootProject.file("keystore.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

android {
    // …
    signingConfigs {
        create("release") {
            storeFile = rootProject.file(proprietesSignature.getProperty("storeFile"))
            storePassword = proprietesSignature.getProperty("storePassword")
            keyAlias = proprietesSignature.getProperty("keyAlias")
            keyPassword = proprietesSignature.getProperty("keyPassword")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            signingConfig = signingConfigs.getByName("release")
        }
    }
}`
}</CodeBlock>
            <ColoredBox title="Attention">
                Ajoutez <IC>keystore.properties</IC> et <IC>*.jks</IC> au fichier <IC>.gitignore</IC> avant le premier
                commit. Une clé publiée dans un dépôt doit être considérée comme compromise.
            </ColoredBox>
        </section>

        <section>
            <h2>Créer la clé de téléversement</h2>
            <ol>
                <li>Choisissez <strong>Build › Generate Signed App Bundle or APK…</strong>, puis <strong>Android App Bundle</strong>.</li>
                <li>Cliquez sur <strong>Create new…</strong> et choisissez un fichier <IC>.jks</IC> placé hors du projet.</li>
                <li>Choisissez des mots de passe solides, l'alias <IC>bibliotheque</IC>, et une validité de 25 ans ou plus.</li>
                <li>Remplissez le certificat : nom, organisation, et le code de pays <IC>CA</IC>.</li>
            </ol>
            <Figure
                src={imgCreerCle}
                alt="Fenêtre New Key Store : le chemin du fichier .jks, le mot de passe du magasin, puis l'alias, le mot de passe et la validité de la clé, et les champs du certificat (nom, unité, organisation, ville, province, code de pays)."
                caption="La fenêtre de création d'une nouvelle clé."
                width="30rem" />
        </section>

        <section>
            <h2>Générer le bundle signé</h2>
            <p>
                Choisissez le magasin de clés, l'alias et les mots de passe, puis cliquez sur <strong>Next</strong>,
                choisissez la variante <strong>release</strong> et cliquez sur <strong>Create</strong>. Sur un ordinateur
                partagé, ne cochez pas <strong>Remember passwords</strong>.
            </p>
            <Figure
                src={imgGenererBundle}
                alt="Fenêtre Generate Signed Bundle or APK : le module app, le chemin du magasin de clés avec les boutons Create new et Choose existing, le mot de passe du magasin, l'alias et le mot de passe de la clé, et la case Remember passwords."
                caption="Le choix de la clé avant de générer le bundle." />
            <p>
                Avec <IC>keystore.properties</IC> en place, Gradle peut aussi produire le bundle signé dans le Terminal :
            </p>
            <CodeBlock language="terminal">{
`./gradlew bundleRelease`
}</CodeBlock>
        </section>

        <section>
            <h2>Analyser le résultat</h2>
            <p>
                À la fin de la compilation, une notification propose <strong>locate</strong> ou <strong>analyze</strong>.
                <strong> Build › Analyze APK…</strong> ouvre aussi un <IC>.aab</IC> ou un <IC>.apk</IC>.
                <IC>classes.dex</IC> contient le code et <IC>res</IC> les ressources : comparez leur taille avant et après R8.
            </p>
            <Figure
                src={imgAnalyser}
                alt="APK Analyzer d'Android Studio sur l'APK release du projet d'exemple : taille de l'APK 736,5 Ko, taille du téléchargement 607,4 Ko. La liste des fichiers montre classes.dex, 557,6 Ko soit 90,7 % du téléchargement, puis lib, META-INF, resources.arsc, kotlin, assets, AndroidManifest.xml et res, avec leur taille."
                caption="L'APK Analyzer sur un APK release réduit par R8 : le code de classes.dex occupe presque tout le téléchargement."
                source="Android Studio, projet d'exemple du cours" />
        </section>

        <section>
            <h2>La signature de l'application par Google Play</h2>
            <p>
                Vous signez le bundle avec votre <strong>clé de téléversement</strong>. Google Play le signe ensuite avec la
                <strong> clé de l'application</strong>, qu'il conserve, avant de le distribuer aux utilisateurs. Si vous
                perdez votre clé de téléversement, Google peut la réinitialiser.
            </p>
            <Figure
                src={imgSignaturePlay}
                alt="Schéma de gauche à droite : le développeur signe l'application avec sa clé de téléversement, Google la signe de nouveau avec la clé de signature de l'application, puis la distribue à l'utilisateur."
                caption="Deux clés : celle du développeur, puis celle de Google Play." />
            <ColoredBox title="À retenir">
                Sauvegardez la clé et ses mots de passe en lieu sûr, hors de l'ordinateur et hors de Git.
            </ColoredBox>
        </section>

        <section>
            <h2>La fiche Google Play</h2>
            <ul>
                <li>Un compte développeur Google Play, payé une seule fois.</li>
                <li>La fiche : le nom, une description courte et une longue, une icône de 512 px et des captures d'écran.</li>
                <li>Une politique de confidentialité, obligatoire si l'application collecte des données.</li>
                <li>Le questionnaire de classification du contenu et la section Sécurité des données.</li>
                <li>Des tests internes ou fermés, avant la publication en production.</li>
            </ul>
            <ColoredBox title="Liste de contrôle">
                <IC>applicationId</IC> définitif ; <IC>versionCode</IC> augmenté ; bundle release signé ;
                application testée sur plusieurs appareils.
            </ColoredBox>
        </section>

        <section>
            <h2>Récapitulatif de la séance</h2>
            <ul>
                <li>Beaucoup de tests unitaires, moins de tests d'interface.</li>
                <li>Arrange, Act, Assert.</li>
                <li>De fausses dépendances, grâce aux interfaces.</li>
                <li>debug pour développer, release pour publier.</li>
                <li>Un <IC>applicationId</IC> définitif et un <IC>versionCode</IC> croissant.</li>
                <li>R8, avec des règles <IC>-keep</IC> pour les DTO.</li>
            </ul>
            <p>
                Les tests sont détaillés dans les notes sur les <Link href="/module-10/tests">tests d'une application</Link>.
            </p>
        </section>
    </>
}
