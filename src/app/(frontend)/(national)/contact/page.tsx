import { redirect } from 'next/navigation'

// L'action de contact nationale est « Exposer mon besoin ».
export default function Page() {
  redirect('/exposer-mon-besoin')
}
