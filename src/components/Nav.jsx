import './styles/Nav.scss'
import { Link } from 'react-router-dom'

const Nav = () => {
    return (
        <div className="nav">
            <Link to='/' className="nav__name">
                Hav
                <span className="nav__name-accent">Chick</span>
            </Link>
        </div>
    )
}

export default Nav