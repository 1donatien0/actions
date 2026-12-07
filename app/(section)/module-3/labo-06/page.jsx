import Link from "next/link";

import ColoredBox from "@/components/ColoredBox";
import IC from "@/components/InlineCode";

/**
 * @type {import("next").Metadata}
 */
export const metadata = {
    title: "Laboratoire 6 — Formulaire de livre",
    description: "Construire un formulaire de livre validé, avec remontée d'état et rememberSaveable, à la maison.",
    keywords: ["laboratoire", "formulaire", "OutlinedTextField", "validation", "remontée d'état", "rememberSaveable", "rotation"],
    group: "evaluations"
}

export default function Page() {
    return <>
        <section>
            <h2>Objectif</h2>
            <p>
                Construire le formulaire d'ajout d'un livre : titre, auteur, année et nombre de pages, avec validation.
                Le livre créé s'affiche sous le formulaire. Vous utiliserez <IC>OutlinedTextField</IC>, la remontée
                d'état et <IC>rememberSaveable</IC>, pour que les saisies survivent à la rotation.
            </p>
            <p>
                Commencez en classe s'il reste du temps, et terminez à la maison avant la séance suivante.
                Le projet de départ s'appelle <IC>labo06-formulaire-livre</IC>. Les notions utiles sont dans les notes sur
                la <Link href="/module-3/saisie">saisie, la remontée d'état et la rotation</Link>.
            </p>
        </section>

        <section>
            <h2>Travail à réaliser</h2>
            <ol>
                <li>
                    Ouvrir <IC>labo06-formulaire-livre</IC>. Les fonctions de validation sont fournies dans
                    <IC>donnees/Validation.kt</IC>.
                </li>
                <li>
                    Transformer <IC>ChampTexte</IC> en composable <strong>sans état</strong>, avec les paramètres
                    <IC>valeur</IC>, <IC>onChange</IC>, <IC>etiquette</IC>, <IC>erreur</IC> et <IC>clavier</IC>.
                </li>
                <li>
                    Dans <IC>FormulaireLivre</IC>, déclarer les états du titre, de l'auteur, de l'année et du nombre
                    de pages avec <IC>rememberSaveable</IC>.
                </li>
                <li>
                    Afficher les erreurs avec <IC>isError</IC> et <IC>supportingText</IC>, seulement après une première
                    saisie. Utiliser le clavier numérique pour l'année et le nombre de pages.
                </li>
                <li>
                    Le bouton « Ajouter » reste désactivé tant que le formulaire est invalide. Il crée le livre,
                    vide les champs et affiche la fiche du livre créé dans une <IC>Card</IC>.
                </li>
                <li>Tester la rotation : les saisies doivent être conservées.</li>
            </ol>
            <ColoredBox title="Règles de validation">
                Le titre et l'auteur sont obligatoires ; l'année est comprise entre 1450 et 2026 ;
                le nombre de pages est supérieur à 0.
            </ColoredBox>
            <ColoredBox title="Remise">
                Trois captures (erreurs affichées, livre créé, écran après une rotation), plus le projet compressé
                en ZIP, sans le dossier <IC>build</IC>, déposé sur eCité.
            </ColoredBox>
        </section>

        <section>
            <h2>Vérifiez avant de remettre</h2>
            <ul>
                <li>Les quatre règles de validation sont appliquées, avec des messages clairs.</li>
                <li>La remontée d'état est respectée : <IC>ChampTexte</IC> est sans état.</li>
                <li>Les saisies sont conservées à la rotation (<IC>rememberSaveable</IC>).</li>
                <li>Le bouton est désactivé si le formulaire est invalide, et les claviers sont adaptés.</li>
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
                Le module 4 porte sur les listes et Material 3 : les listes avec <IC>LazyColumn</IC>, puis
                <IC>Scaffold</IC> et les composants Material 3. Remettez le laboratoire 6 avant le début de la séance.
            </p>
        </section>
    </>
}
