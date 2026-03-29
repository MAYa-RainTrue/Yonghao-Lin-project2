import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';

function Navbar() {
    return (
        <nav className="nav">
            <div className="nav__inner">
                <NavLink to="/" className="nav__brand">
                    Sudoku Mock
                </NavLink>

                <div className="nav__links">
                    <NavLink to="/" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>
                        Home
                    </NavLink>
                    <NavLink to="/games" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>
                        Games
                    </NavLink>
                    <NavLink to="/scores" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>
                        Scores
                    </NavLink>
                    <NavLink to="/rules" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>
                        Rules
                    </NavLink>
                    <NavLink to="/login" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>
                        Login
                    </NavLink>
                    <NavLink to="/register" className={({ isActive }) => isActive ? 'nav__link nav__link--active' : 'nav__link'}>
                        Register
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;