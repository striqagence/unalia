import Link from 'next/link'

type Group = { name: string; slug: string; status?: string | null }

export function Footer({
  groups = [],
  nationalHref = '',
}: {
  groups?: Group[]
  nationalHref?: string
}) {
  const h = (p: string) => nationalHref + p
  return (
    <footer className="footer">
      <div className="cols">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/unalia-logo-inverse.svg"
            alt="Unalia, réseau d’experts"
            width={180}
            height={56}
          />
          <p style={{ marginTop: 18, opacity: 0.72, fontSize: 15 }}>
            La lettre mensuelle : les prochains events et l’article du mois.
          </p>
        </div>
        <div className="links">
          <div>
            <h4>Unalia</h4>
            <Link href={h('/le-reseau')}>Le réseau</Link>
            <Link href={h('/les-expertises')}>Les expertises</Link>
            <Link href={h('/events')}>Events</Link>
            <Link href={h('/ressources')}>Ressources</Link>
            <Link href={h('/contact')}>Contact</Link>
          </div>
          <div>
            <h4>Les groupes</h4>
            {groups.map((g) => (
              <Link key={g.slug} href={h('/les-groupes')}>
                {g.name}
                {g.status === 'creation' ? ' · en création' : ''}
              </Link>
            ))}
          </div>
          <div>
            <h4>Nous rejoindre</h4>
            <Link href={h('/rejoindre')}>Rejoindre un groupe</Link>
            <Link href={h('/devenir-referent')}>Devenir référent</Link>
          </div>
        </div>
      </div>
      <div className="legal">
        <span>© {new Date().getFullYear()} Unalia · Voir plus large. Décider plus juste.</span>
        <Link href={h('/mentions-legales')}>Mentions légales</Link>
        <span style={{ marginLeft: 'auto' }}>Conception et réalisation StriQ</span>
      </div>
    </footer>
  )
}
