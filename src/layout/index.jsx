import { Outlet } from 'react-router'
import "../app.css"

export default function Layout() {
  return (
    <>
      {/* <nav>
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/products">
              Products
            </NavLink>
          </li>
   
        </ul>
      </nav> */}
      <Outlet />
    </>
  )}