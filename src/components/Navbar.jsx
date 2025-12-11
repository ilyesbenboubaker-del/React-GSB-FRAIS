import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-link">Accueil</Link>

          {user && (
            <>
              <Link to="/dashboard" className="navbar-link">Tableau de bord</Link>
              <Link to="/frais/ajouter" className="navbar-link">Saisir une note de frais</Link>
            </>
          )}
        </div>

        <div className="navbar-right">
          {user ? (
            <button
              onClick={handleLogout}
              className="navbar-link"
              style={{ background: 'none', border: 'none' }}
            >
              Déconnexion
            </button>
          ) : (
            <Link to="/login" className="navbar-link">Connexion</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;