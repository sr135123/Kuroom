import { Link } from 'react-router-dom';

function MyWorksPage() {
  return (
    <div>
      <h1>My Works</h1>
      <Link to="/create">
        <button>+ Create New Character</button>
      </Link>
      <div className="character-grid">
        {/* User's created character cards will be mapped here */}
        <p>My works grid placeholder</p>
      </div>
    </div>
  );
}

export default MyWorksPage;
