function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <div>
            <h1 className="name">Filiz Van Zandt</h1>
            <p className="title">Aspiring Full-Stack Developer</p>
          </div>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#experience">Experience</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
