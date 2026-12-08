import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 7 — Liste de tâches (LazyColumn)",
    description: "Afficher une longue liste de tâches avec LazyColumn, des clés stables et des en-têtes collants, en classe.",
    keywords: ["laboratoire", "lazycolumn", "stickyheader", "clé", "animateitem"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Afficher une longue liste efficacement avec <IC>LazyColumn</IC>, des clés stables et des
                en-têtes collants. Ce laboratoire se fait en classe. Le projet de départ s'appelle
                <IC>labo07-taches-material</IC>. Les notions utiles sont dans les notes sur
                les <Link href="/module-4/listes">listes paresseuses</Link>. Pour <IC>copy()</IC> et les listes d'état,
                revoyez l'<Link href="/module-3/etat">état et la recomposition</Link> du module 3.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo07-taches-material</IC>. Cinquante tâches sont générées par
                    <IC>genererTaches()</IC>. <IC>LigneTache</IC> est fournie.
                </li>
                <li>Remplacer la <IC>Column</IC> défilante par une <IC>LazyColumn</IC>.</li>
                <li>
                    Ajouter un <IC>item</IC> d'en-tête : « Mes tâches » et
                    « X tâche(s) restante(s) sur N ».
                </li>
                <li>
                    Regrouper les tâches par priorité (Haute, Moyenne, Basse), avec un <IC>stickyHeader</IC> par groupe.
                    Le fond de l'en-tête est <IC>secondaryContainer</IC>.
                </li>
                <li>
                    Utiliser <IC>{"items(liste, key = { it.id })"}</IC>, <IC>Modifier.animateItem()</IC> et
                    un <IC>HorizontalDivider</IC>.
                </li>
                <li>
                    Brancher la case à cocher avec <IC>copy()</IC>, et le bouton supprimer avec
                    <IC>{"removeAll { it.id == t.id }"}</IC>.
                </li>
            </ol>
            <ColoredBox title="Remise">
                Une courte vidéo du défilement et d'une suppression, plus le projet compressé en ZIP,
                sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li><IC>LazyColumn</IC> avec <IC>item</IC> et <IC>items</IC>, et plus de <IC>verticalScroll</IC>.</li>
                <li>Une clé stable, l'identifiant, pour chaque élément.</li>
                <li>Des en-têtes collants par priorité, avec le nombre de tâches.</li>
                <li>Cocher et supprimer fonctionnent, et le compteur est à jour.</li>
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
