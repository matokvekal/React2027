/*
 * Menu2 — a generic menu: it does not know its items, the parent puts them inside.
 * What we learn: the `children` prop, typed as ReactNode.
 *   <Menu2> <MenuItem .../> <MenuItem .../> </Menu2>   → the items arrive as `children`
 */
import type { ReactNode } from 'react';
import './Menu2.css';

type Menu2Props = {
  children: ReactNode;
};

function Menu2({ children }: Menu2Props) {
  return (
    <nav className="Menu2">
      <ul>{children}</ul>
    </nav>
  );
}

export default Menu2;
