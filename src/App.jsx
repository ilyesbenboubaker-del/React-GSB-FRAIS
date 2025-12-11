import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FraisAdd from './pages/FraisAdd';
import FraisEdit from './pages/FraisEdit';
import FraisHorsForfait from './pages/FraisHorsForfait';
import FraisHorsForfaitAdd from './pages/FraisHorsForfaitAdd';
import FraisHorsForfaitEdit from './pages/FraisHorsForfaitEdit';
import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/frais/ajouter"
          element={
            <PrivateRoute>
              <FraisAdd />
            </PrivateRoute>
          }
        />

        <Route
          path="/frais/modifier/:id"
          element={
            <PrivateRoute>
              <FraisEdit />
            </PrivateRoute>
          }
        />

        <Route
          path="/frais/:id/hors-forfait"
          element={
            <PrivateRoute>
              <FraisHorsForfait />
            </PrivateRoute>
          }
        />

        <Route
          path="/frais/:id/hors-forfait/ajouter"
          element={
            <PrivateRoute>
              <FraisHorsForfaitAdd />
            </PrivateRoute>
          }
        />

        <Route
          path="/frais/:id/hors-forfait/modifier/:idHF"
          element={
            <PrivateRoute>
              <FraisHorsForfaitEdit />
            </PrivateRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;