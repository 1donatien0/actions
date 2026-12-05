import Image from 'next/image'

import styles from './Figure.module.css'

/**
 * Image accompagnée d'une légende et de sa source.
 * L'image doit être importée de façon statique pour que le chemin de base du site soit respecté.
 */
export default function Figure({ src, alt, caption, source = 'developer.android.com (licence CC BY 2.5)', width }) {
    return <figure className={styles.figure} style={width ? { maxWidth: width } : undefined}>
        <Image
            src={src}
            alt={alt}
            className={styles.image}
            sizes="(max-width: 60rem) 100vw, 60rem" />
        {(caption || source) &&
            <figcaption className={styles.caption}>
                {caption}
                {source && <span className={styles.source}>Capture : {source}</span>}
            </figcaption>
        }
    </figure>
}
