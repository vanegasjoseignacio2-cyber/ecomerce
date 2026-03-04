import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext' 
import PrivateRoute from './context/PrivateRoute'
import Home from './components/pages/Home'
import Loginpage from './components/pages/Loginpag'
import RegisterPage from './components/pages/Registerpage'
import ProductosPage from './components/pages/Productospage'
import AdminPanel from './components/pages/Admin'
import Perfilpage from './components/pages/perfilpage'
import Carritopage from './components/pages/CarritoPage'
import { Toaster } from 'react-hot-toast'
import ForgotPassword from './components/Auth/ForgotPassword'
import VerifyCode from './components/Auth/VerifyCode'
import Contactopage from './components/pages/contactoPage'
import EditarPage from './components/pages/editarPage'

function App() {
  return (
    <AuthProvider>
      <CartProvider>                                   
        <Toaster position="top-center" />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Loginpage />} />
          <Route path='/register' element={<RegisterPage />} />

          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/verify-code' element={<VerifyCode />} />
          <Route path='/contacto' element={<Contactopage/>} />
          <Route path='/productos' element={<ProductosPage />} />

          <Route path='/editar' element={<EditarPage />} />

          <Route path='/perfil' element={
            <PrivateRoute>
              <Perfilpage />
            </PrivateRoute>
          } />

          <Route path='/carrito' element={<Carritopage />} />

          <Route path='/admin' element={
            <PrivateRoute rolRequerido="admin">
              <AdminPanel />
            </PrivateRoute>
          } />
        </Routes>
      </CartProvider>
    </AuthProvider>
  )
}

export default App