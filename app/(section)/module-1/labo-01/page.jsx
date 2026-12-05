import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import Figure from "@/components/Figure";
import IC from "@/components/InlineCode";

import imgLancer from "@/public/img/module-1/lancer-application.jpg";
import imgLogcat from "@/public/img/module-1/logcat.jpg";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 1 — Installation et premier projet",
    description: "Installer Android Studio et personnaliser une première application Compose, en classe.",
    keywords: ["laboratoire", "android studio", "compose", "logcat", "émulateur"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Installer Android Studio, le SDK et un appareil virtuel, puis créer et personnaliser
                une première application Compose : votre nom, une couleur de fond et un message dans le Logcat.
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance, avec un
                accompagnement individuel. Le projet de départ s'appelle <IC>labo01-premier-projet</IC>.
            </p>
            <p>
                Toutes les manipulations sont expliquées, captures à l'appui, dans
                les <Link href="/module-1/android-studio">notes sur Android Studio</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Installer Android Studio stable, le SDK Android 35, et un appareil virtuel Pixel (API 35).</li>
                <li>
                    Ouvrir <IC>labo01-premier-projet</IC>, ou créer un projet Empty Activity nommé
                    <IC>Labo01_Bonjour_#######</IC>, avec l'API minimum 26. Les dièses sont votre matricule.
                </li>
                <li>Déclarer une constante <IC>TAG</IC> et écrire « onCreate a été appelée » dans le Logcat avec <IC>Log.d</IC>.</li>
                <li>Envelopper l'écran dans une <IC>Surface</IC> de couleur <IC>primaryContainer</IC>.</li>
                <li>
                    Dans <IC>Presentation</IC>, afficher « Bonjour, je m'appelle … » avec votre nom complet,
                    puis le nom du cours. Les deux <IC>Text</IC> sont dans une <IC>Column</IC>.
                </li>
                <li>Exécuter sur l'émulateur et retrouver le message avec le filtre <IC>tag:MainActivity</IC>.</li>
            </ol>
            <ColoredBox title="Remise">
                Deux captures d'écran, celle de l'émulateur et celle du Logcat, plus le projet compressé
                en ZIP, sans le dossier <IC>build</IC>.
            </ColoredBox>
        </section>

        <section>
            <h2>Repères visuels</h2>
            <p>
                Avant de lancer l'application, vérifiez que l'appareil virtuel est bien choisi dans la barre d'outils.
            </p>
            <Figure
                src={imgLancer}
                alt="Barre d'outils d'Android Studio avec la liste des appareils ouverte, la configuration app, puis les boutons Run et Debug."
                caption="Choisir l'appareil, puis cliquer sur Run."
                width="36rem" />
            <p>
                Votre capture du Logcat doit montrer le filtre <IC>tag:MainActivity</IC> et la ligne
                « onCreate a été appelée ». Avec le filtre, il ne reste que vos propres messages.
            </p>
            <Figure
                src={imgLogcat}
                alt="Fenêtre Logcat avec un champ de filtre en haut et une liste de lignes de journal, chacune avec la date, l'heure, le tag, le niveau et le message."
                caption="La fenêtre Logcat, ici sans filtre : vos messages se perdent parmi ceux du système." />
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>L'application démarre sur l'émulateur sans erreur.</li>
                <li>Le nom complet et le nom du cours sont affichés.</li>
                <li>Le message <IC>Log.d</IC> est visible dans le Logcat.</li>
                <li>La <IC>Surface</IC> et la <IC>Column</IC> sont bien utilisées.</li>
            </ul>
        </section>
    </>
}
