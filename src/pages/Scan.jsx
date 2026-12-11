import { PageTitle, Card, ComingSoon } from '../components/UI'

export default function Scan() {
  return (
    <>
      <PageTitle icon="📷" title="Escanear códigos" subtitle="Usa la cámara para leer códigos de barras" />
      <div className="viewfinder">
        <div className="viewfinder__frame"><span /></div>
        <p>Apunta la cámara al código</p>
      </div>
      <Card>
        <p className="muted">La cámara se activará en una fase futura. Por ahora esta es solo la vista previa del diseño.</p>
        <ComingSoon>Activar cámara</ComingSoon>
      </Card>
    </>
  )
}
