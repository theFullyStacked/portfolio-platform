import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar">
            <p className="navbar_brand">PORTFOLIO</p>
            <ul className="navbar_links">
                <li>
                    <NavLink to="/" end
                        className={({ isActive }) =>
                            isActive ? 'navbar_link navbar_link--active' : 'navbar_link'}>
                        Projects
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/add-project"
                        className={({ isActive }) =>
                            isActive ? 'navbar_link navbar_link--active' : 'navbar_link'}>
                        Add Project
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar