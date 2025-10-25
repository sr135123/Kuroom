import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">Kuroom</Link>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/my-works">My Works</Link>
          </li>
        </ul>
        <input type="search" placeholder="Search" />
        <button>Profile</button>
      </nav>
    </header>
  );
}

export default Header;
