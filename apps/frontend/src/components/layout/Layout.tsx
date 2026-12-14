import { NavLink, Outlet } from 'react-router-dom'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

/**
 * Displays the shared navigation, page content and footer.
 * Guests can register or log in.
 * Signed-in users can manage their account and log out.
 *
 * @returns The main application layout.
 */
function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="navbar">
          <h1 className="logo">
            FITNESS<span>WEB</span>
          </h1>

          <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/search">Search</NavLink>
            <NavLink to="/workouts">Workouts</NavLink>
            <NavLink to="/goals">Goals</NavLink>
            <NavLink to="/fitness-tips">Fitness tips</NavLink>
            <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="login-btn">Login</button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button className="register-btn">Register</button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
                      <NavLink to="/help">Help</NavLink>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <h2>
          FITNESS<span>WEB</span>
        </h2>

        <p>
          Build strength. Stay active. Stay consistent.

          Team Members: Bosco Nkomeje and Taranpreet Singh
        </p>
      </footer>
    </>
  )
}

export default Layout