import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 19 — Tester l'application des tâches",
    description: "Écrire les tests unitaires et les tests d'interface de l'application du laboratoire 15, en classe.",
    keywords: ["laboratoire", "tests unitaires", "fausse api", "MainDispatcherRule", "compose test", "robolectric"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Écrire les tests de l'application du laboratoire 15 : le <IC>ViewModel</IC> (succès, erreurs, réessayer),
                la lecture du JSON et des tests d'interface Compose. Un exemple de chaque sorte de test est fourni.
            </p>
            <p>
                Ce laboratoire se fait en classe, pendant les 45 dernières minutes de la séance. Le projet de départ
                s'appelle <IC>labo19-tests</IC> : ouvrez-le avec <strong>File › Open</strong> et vérifiez qu'il compile
                avant de commencer. Les notions utiles sont dans les notes sur
                les <Link href="/module-10/tests">tests d'une application</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>Ouvrir <IC>labo19-tests</IC> : l'application fonctionne déjà, et les tests à écrire sont marqués TODO.</li>
                <li>Lire les exemples fournis, un par fichier, en repérant Arrange, Act et Assert.</li>
                <li>
                    <IC>TachesViewModelTest</IC> : la conversion, l'erreur réseau, l'erreur du serveur
                    (<IC>HttpException</IC> 500) et « Réessayer ».
                </li>
                <li><IC>TacheDtoTest</IC> : la lecture d'un JSON qui contient un champ inconnu, et la conversion vers <IC>Tache</IC>.</li>
                <li>
                    <IC>EcranTachesTest</IC>, avec Robolectric et Compose Test : l'état <IC>Chargement</IC> (par son
                    <IC>testTag</IC>) et le bouton « Réessayer » (<IC>performClick</IC>).
                </li>
                <li>Exécuter tous les tests : les 10 tests doivent être verts.</li>
            </ol>
            <ColoredBox title="Remise">
                Une capture de la fenêtre des tests, avec les 10 tests verts, plus le projet compressé en ZIP, sans le
                dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les 10 tests passent.</li>
                <li>Chaque test vérifie une seule chose, et son nom le dit clairement.</li>
                <li>Aucun test n'accède au réseau : ils utilisent tous la fausse API.</li>
                <li>Les tests d'interface portent sur le composable sans état.</li>
            </ul>
        </section>

        <section>
            <h2>Barème</h2>
            <p>
                Le laboratoire est noté sur 20 points : fonctionnalité 10, qualité du code 4,
                accessibilité et bonnes pratiques 4, remise 2.
            </p>
        </section>
    </>
}
