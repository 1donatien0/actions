import styles from './OverflowContainer.module.css'

export default function OverflowContainer({children, label = 'Tableau défilable'}) {
    return <div className={styles.container} tabIndex={0} role="region" aria-label={label}>
        {children}
    </div>
}
