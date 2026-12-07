type Props = {
  title?: string | null
  text?: string | null
  linkLabel?: string | null
  linkUrl?: string | null
}

export function Banner({ title, text, linkLabel, linkUrl }: Props) {
  if (!title && !text) return null
  return (
    <div className="banner">
      {title && <b>{title}</b>}
      {text && <span>{text}</span>}
      {linkLabel && linkUrl && <a href={linkUrl}>{linkLabel}</a>}
    </div>
  )
}
