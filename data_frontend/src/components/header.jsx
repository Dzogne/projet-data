import Logo from '../assets/logo.svg';
import { Link, NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function header() {
    const navigate = useNavigate(); // Hook for navigation
    return (
        <header className="bg-white md:px-10 py-5 flex justify-between items-center ">
            {/* Logo */}
            <Link to={"/"} className="flex items-center">
                <img src={Logo} alt="logo" className='w-45 hover:scale-105 transition-all' />
            </Link>

            {/* Navigation */}
            <div className="flex items-center space-x-8">
                <NavLink
                    to="/"
                    className="text-gray-700 hover:text-blue-900 px-3 py-2 text-sm font-medium"
                >
                    Accueil
                </NavLink>
                <NavLink
                    to="/resultats"
                    className="text-gray-700 hover:text-sky-900 px-3 py-2 text-sm font-medium"
                >
                    À propos
                </NavLink>
                <NavLink
                    to="/inscription"
                    className="text-gray-700 hover:text-blue-900 px-3 py-2 text-sm font-medium"
                >
                    Inscription/Connexion
                </NavLink>
            </div>

            {/* Contact et CTA */}
            <div className="flex items-center space-x-8">
                {/* Numéro de téléphone */}
                <div className="hidden lg:flex items-center text-gray-600">
                    <span className="text-sm">
                        (+237) 680598671
                    </span>
                </div>

                {/* Bouton CTA */}
                <button className="bg-sky-900 hover text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 cursor-pointer"
                    onClick={() => navigate('/demo')}>
                    Obtenez une demo
                </button>
            </div>
        </header>
    )
}
