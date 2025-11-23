// Layout component with navigation
import { Link, Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
    return (
        <div className="layout">
            <nav className="navbar">
                <ul className="nav-list">
                    <li>
                        <Link to="/profile" className="nav-link">
                            Perfil
                        </Link>
                    </li>
                    <li>
                        <Link to="/championships" className="nav-link">
                            Campeonatos
                        </Link>
                    </li>
                    <li>
                        <Link to="/edit-profile" className="nav-link">
                            Editar Perfil
                        </Link>
                    </li>
                </ul>
            </nav>
            <main className="content">
                <Outlet />
            </main>
        </div>
    );
}
