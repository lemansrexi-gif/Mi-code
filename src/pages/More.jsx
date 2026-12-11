import { PageTitle } from '../components/UI'
import MenuGrid from '../components/MenuGrid'

export default function More({ go }) {
  return (
    <>
      <PageTitle icon="☰" title="Todas las secciones" subtitle="Elige a dónde ir" />
      <MenuGrid go={go} />
    </>
  )
}
