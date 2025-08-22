import React from 'react'
import "./Navbar.css"
function Navbar() {
  return (
    <div className='Navbar'>
     <nav class="navbar navbar-expand-lg">
  <div class="container-fluid">
    <div class="brand">Devkit.</div>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="options">
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link">Account</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link">Service</a>
        </li>
          <li class="nav-item">
          <a class="nav-link">Contact</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar
