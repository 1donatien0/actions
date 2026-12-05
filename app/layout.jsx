export const metadata = {
    title: 'Développement Android',
    description: 'Cours de développement d\'applications mobiles Android, Collège La Cité.'
}

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <body>
                {children}
            </body>
        </html>
    )
}