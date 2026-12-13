/*
 * MenuItem — one item of Menu2. Everything comes from props.
 * What we learn: required props (label, link) vs an optional prop (color).
 */
import './MenuItem.css';

type MenuItemProps = {
  label: string; // required
  link: string; // required
  color?: string; // optional
};

function MenuItem({ label, link, color = '#6366f1' }: MenuItemProps) {
  return (
    <li className="MenuItem">
      <a href={link} style={{ borderColor: color, color }}>
        {label}
      </a>
    </li>
  );
}

export default MenuItem;
