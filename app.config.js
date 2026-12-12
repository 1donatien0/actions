import vsBase from 'react-syntax-highlighter/dist/cjs/styles/prism/vs'
import vsdark from 'react-syntax-highlighter/dist/cjs/styles/prism/vsc-dark-plus'
import kotlin from 'react-syntax-highlighter/dist/cjs/languages/prism/kotlin'
import xml from 'react-syntax-highlighter/dist/cjs/languages/prism/markup'
import terminal from 'react-syntax-highlighter/dist/cjs/languages/prism/bash'
import properties from 'react-syntax-highlighter/dist/cjs/languages/prism/properties'

// Couleurs du thème « vs » assombries pour atteindre un contraste de 4,5:1 sur fond blanc (WCAG 2.2 AA)
const couleursAccessibles = { '#ff0000': '#c40000', '#36acaa': '#1d6f6d', '#e90': '#8a5300', '#2b91af': '#1d6a82' };
const vs = Object.fromEntries(Object.entries(vsBase).map(([cle, style]) => [
    cle,
    style.color && couleursAccessibles[style.color.toLowerCase()]
        ? { ...style, color: couleursAccessibles[style.color.toLowerCase()] }
        : style
]));

const appConfig = {
    // À ajuster selon le compte GitHub qui hébergera le site
    domain: 'https://1donatien0.github.io/dev-android',
    title: 'Développement Android',
    description: 'Ce cours vous initie au développement d\'applications mobiles natives pour Android avec Kotlin et Jetpack Compose. Module par module, vous apprendrez à construire des interfaces, à gérer l\'état, à afficher des listes, à naviguer, à structurer l\'application, à conserver des données et à consommer une API REST. Le module 1 est une introduction. L\'examen 1 porte sur les modules 2 à 4, l\'examen 2 sur les modules 5 à 7 et l\'examen 3 sur les modules 8 à 10.',
    sectionName: 'module',
    code: {
        languages: {
            'kotlin': { tag: 'Kotlin', renderer: kotlin },
            'xml': { tag: 'XML', renderer: xml },
            'terminal': { tag: 'Terminal', renderer: terminal },
            'gradle': { tag: 'Gradle', renderer: kotlin },
            'properties': { tag: 'Configuration', renderer: properties }
        },
        themes: {
            light: vs,
            dark: vsdark
        }
    }
}

export default appConfig;
