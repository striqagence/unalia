import Link from 'next/link'
import { NewsletterForm } from './NewsletterForm'
import { Watermark } from './BrandSymbol'
import { groupUrl } from '@/lib/site'

type Group = { name: string; slug: string; status?: string | null }

export function Footer({
  groups = [],
  nationalHref = '',
  linkedin,
}: {
  groups?: Group[]
  nationalHref?: string
  linkedin?: string | null
}) {
  const h = (p: string) => nationalHref + p
  return (
    <footer>
      <Watermark />
      <div className="g">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/unalia-logo-inverse.svg" alt="Unalia, réseau d’experts" />
          <p>La lettre mensuelle : les prochains events et l’article du mois.</p>
          <NewsletterForm />
        </div>
        <div className="c">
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
            {groups
              .filter((g) => g.status !== 'creation')
              .map((g) => (
                <a key={g.slug} href={groupUrl(g.slug)}>
                  {g.name}
                </a>
              ))}
            <Link href={h('/les-groupes')}>Tous les groupes</Link>
          </div>
          <div>
            <h4>Nous rejoindre</h4>
            <Link href={h('/rejoindre')}>Rejoindre un groupe</Link>
            <Link href={h('/devenir-referent')}>Devenir référent</Link>
            {linkedin && (
              <a href={linkedin} target="_blank" rel="nofollow noopener noreferrer">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="lg">
        <span>© {new Date().getFullYear()} Unalia · Voir plus large. Décider plus juste.</span>
        <span className="sp">
          <Link href={h('/mentions-legales')}>Mentions légales</Link>
          <Link href={h('/mentions-legales')}>Confidentialité</Link>
          <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            Conception et réalisation
            <a href="https://striq.fr" target="_blank" rel="nofollow noopener noreferrer" aria-label="StriQ">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/striq.png" alt="StriQ" />
            </a>
          </span>
        </span>
      </div>
    </footer>
  )
}
