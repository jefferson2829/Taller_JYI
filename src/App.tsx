import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { CatalogoPage } from './pages/CatalogoPage'
import { ContactoPage } from './pages/ContactoPage'
import { HistoriaPage } from './pages/HistoriaPage'
import { HomePage } from './pages/HomePage'
import { PoliticaDatosPage } from './pages/PoliticaDatosPage'
import { TerminosPage } from './pages/TerminosPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="catalogo" element={<CatalogoPage />} />
          <Route path="historia" element={<HistoriaPage />} />
          <Route path="contacto" element={<ContactoPage />} />
          <Route path="politica-de-datos" element={<PoliticaDatosPage />} />
          <Route path="terminos" element={<TerminosPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
