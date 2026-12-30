import "./App.css";
function App(){
  return(
    
    <div className="profile-container">
      <h1>Muhammad Aman</h1>
      <p>Student Of Web-Dev in SMIT</p>
      <h2>Skills</h2>
      <ul className="skills-list">
        <li>HTML</li>
        <li>CSS</li>
        <li>JS</li>
        <li>REACT</li>
      </ul>
      <img
       src="profile.jpeg"
       alt="Profile"
       className="profile-img"
      />
      <footer className="footer">Built with react+jsx</footer>
    </div>
  );
}
export default App;