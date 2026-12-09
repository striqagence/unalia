/**
 * Injecte une ou plusieurs données structurées schema.org (JSON-LD) dans la page.
 * Rendu côté serveur, sans JS client. Le `<` est échappé pour éviter toute
 * fermeture prématurée de la balise `</script>` par du contenu CMS.
 */
export function JsonLd({ data }: { data: Array<object | null | undefined> | object }) {
  const items = (Array.isArray(data) ? data : [data]).filter(Boolean) as object[]
  return (
    <>
      {items.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  )
}
