import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">PORTFOLIO</div>

      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contacts">Contacts</a>
      </nav>
    </header>
  );
};

export default Header;
