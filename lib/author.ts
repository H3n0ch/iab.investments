// Author of the guides – shown under the headline and in the box at the end of every article (components/AuthorBox.tsx)
// and named as `author` in the Article JSON-LD. Google weighs who writes on money and tax topics.

export const AUTHOR = {
  name: 'Michael Rautenberg',
  role: 'Inhaber von iab.investments',
  /** Photo in /public, square, at least 160 × 160 px. Null shows the initials until the photo is added. */
  image: '/images/team/michael-rautenberg.jpg' as string | null,
  bio:
    'Michael Rautenberg ist Inhaber von iab.investments und verantwortet die Inhalte. Die Artikel stützen sich auf Gesetzestext, Schreiben der Finanzverwaltung und die Daten der Projekte auf dieser Seite. Sie ersetzen keine Steuerberatung.',
}

export const AUTHOR_INITIALS = AUTHOR.name
  .split(' ')
  .map((w) => w[0])
  .join('')
