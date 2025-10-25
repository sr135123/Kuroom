function HomePage() {
  return (
    <div>
      <h1>Home Page</h1>
      <div>
        <button>Recommended</button>
        <button>Ranking</button>
        <button>New</button>
      </div>
      <div className="character-grid">
        {/* Character cards will be mapped here */}
        <p>Character grid placeholder</p>
      </div>
    </div>
  );
}

export default HomePage;
