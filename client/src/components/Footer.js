import React from 'react'

export default function Footer() {
  return (
    <div>
      <footer className="d-flex flex-wrap justify-content-center align-items-center py-3 border-top">
        <span className="mb-3 mb-md-0 text-muted">© {new Date().getFullYear()} Food Court (MealMate) — Built with MERN Stack</span>
      </footer>
    </div>
  )
}
