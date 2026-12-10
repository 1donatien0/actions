import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 18 — Permissions et notifications",
    description: "Choisir une photo de couverture sans permission et créer un rappel de retour en notification avec POST_NOTIFICATIONS, à la maison.",
    keywords: ["laboratoire", "permissions", "POST_NOTIFICATIONS", "notification", "PickVisualMedia", "AsyncImage"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Dans la fiche d'un livre, choisir une photo de couverture, sans aucune permission, et créer un rappel de
                retour en notification, avec la permission <IC>POST_NOTIFICATIONS</IC>.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo18-livres-permissions</IC>. Les notions utiles sont dans les notes
                sur les <Link href="/module-9/permissions">permissions et les notifications</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo18-livres-permissions</IC> sur un émulateur Android 13 ou plus récent.</li>
                <li>Déclarer <IC>POST_NOTIFICATIONS</IC> dans le manifeste.</li>
                <li>
                    Dans <IC>Rappels.kt</IC> : créer le canal, puis écrire <IC>peutNotifier()</IC> et
                    <IC>afficherRappel()</IC> avec <IC>NotificationCompat</IC>.
                </li>
                <li>
                    Dans <IC>EcranLivre.kt</IC> : un lanceur <IC>PickVisualMedia</IC> pour la photo, et un lanceur
                    <IC>RequestPermission</IC> pour la notification.
                </li>
                <li>
                    Suivre le parcours : permission déjà accordée, on notifie ; explication si le système le conseille ;
                    sinon, on demande ; en cas de refus, un message.
                </li>
                <li>
                    Tester : refuser une fois, puis accepter. Pour recommencer, réinitialisez la permission dans
                    <strong> Paramètres › Applications</strong>.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Trois captures (le dialogue de permission, la notification et la photo choisie), plus le projet compressé
                en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>La permission est demandée au moment du clic, pas au démarrage.</li>
                <li>La notification s'affiche si la permission est accordée.</li>
                <li>Un refus est géré sans plantage, avec un message.</li>
                <li>La photo choisie remplace la couverture.</li>
            </ul>
        </section>

        <section>
            <h2>Barème</h2>
            <p>
                Le laboratoire est noté sur 20 points : fonctionnalité 10, qualité du code 4,
                accessibilité et bonnes pratiques 4, remise 2.
            </p>
        </section>

        <section>
            <h2>Prochaine séance</h2>
            <p>
                Le module 10 porte sur les tests et la publication : tester une application, puis la préparer pour la
                publication. Remettez le laboratoire 18 avant le début de la séance.
            </p>
        </section>
    </>
}
