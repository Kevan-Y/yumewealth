import { Link, NavLink, Outlet } from 'react-router-dom';

// TODO: Student Exercise — Style the Navigation Bar with Tailwind CSS
// Follow "Step 0: Style the Nav Bar" in app/EXERCISE.md to learn Tailwind CSS
// utility classes by building this header from plain unstyled HTML.
//
// The structure below is intentionally unstyled. Your job is to add
// className="..." attributes using Tailwind utilities until it looks like a
// real navigation bar: a sticky white header, a logo on the left, nav links
// on the right, and a highlighted state for the active link.

export function Layout() {
  return (
    <div>
      <header>
        <div>
          <Link to="/">
            <div>Y</div>
            <span>Yumewealth</span>
          </Link>

          <nav>
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/contact">Contact Us</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div>
          © {new Date().getFullYear()} Yumewealth. Learning platform exercise.
        </div>
      </footer>
    </div>
  );
}
