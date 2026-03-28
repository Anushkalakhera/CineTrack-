import React from 'react'
import { Link, NavLink } from "react-router-dom"

function Navbar() {
  return (
    <nav className='bg-gray-900 text-gray-300 shadow-md'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>

          <Link
            to="/"
            className='text-2xl font-semibold font-sans text-cyan-500 hover:text-gray-300 transition-colors duration-200'
          >
            Movie Explorer
          </Link>

          <div className='flex space-x-7'>
            {[
              { to: "/",       label: "Home"       },
              { to: "/movies", label: "Movies"     },
              { to: "/fav",    label: "Favourites" },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `text-base font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-white border-b-2 border-cyan-500'
                      : 'text-cyan-600 hover:text-gray-300'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar