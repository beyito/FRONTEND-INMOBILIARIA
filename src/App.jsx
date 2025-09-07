import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import { UsuarioPage} from './pages/usuarioPage';
import { UsuarioFormPage } from './pages/usuarioFormPage';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Navigate to= "/menuPrincipal" />} />

        <Route path="/menuPrincipal" element={<UsuarioPage/>} />

        <Route path="/usuario">
          <Route path="crearUsuario" element={<UsuarioFormPage />} />
          <Route path="iniciarSesion" element={<UsuarioFormPage />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;