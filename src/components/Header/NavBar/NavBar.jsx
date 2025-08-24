import './NavBar.scss';

export default function NavBar(){
  return(
    <nav className="navbar">
      <ul className="navbar__items">
        <li><a className="navbar__link" href="#">Collections</a></li>
        <li><a className="navbar__link" href="#">Men</a></li>
        <li><a className="navbar__link" href="#">Women</a></li>
        <li><a className="navbar__link" href="#">About</a></li>
        <li><a className="navbar__link" href="#">Contact</a></li>
      </ul>
    </nav>
  )
}