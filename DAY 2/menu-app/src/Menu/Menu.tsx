/*
 * Menu — a menu with fixed items. Two colors come from props.
 * What we learn: a props type with OPTIONAL props (`?`) and default values in the destructuring.
 */
import './Menu.css';

type MenuProps = {
  colorAbout?: string; // optional: if the parent does not pass it, the default below is used
  colorContact?: string;
};

function Menu({ colorAbout = '#e2e8f0', colorContact = '#e2e8f0' }: MenuProps) {
  return (
    <nav className="Menu">
      <a href="#home">Home</a>
      <a href="#about" style={{ color: colorAbout }}>
        About
      </a>
      <a href="#services">Services</a>
      <a href="#contact" style={{ color: colorContact }}>
        Contact
      </a>
    </nav>
  );
}

export default Menu;
