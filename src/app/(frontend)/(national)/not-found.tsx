import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page-hero" style={{ textAlign: 'center' }}>
      <div className="ey" style={{ justifyContent: 'center' }}>
        Erreur 404
      </div>
      <h1>Cette page n’est pas dans le groupe.</h1>
      <p style={{ margin: '0 auto 24px' }}>
        La page que vous cherchez a peut-être été déplacée. Les experts, eux, sont toujours là.
      </p>
      <Link href="/" className="btn btn-primary">
        Retour à l’accueil
      </Link>
    </section>
  )
}
