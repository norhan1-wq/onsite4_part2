import React from 'react'

function footer() {
  return (
 <footer className="bg-dark text-light text-center p-3 mt-5">
 &copy; {new Date().getFullYear()} FakeStore Inc.
 </footer>
 );


}

export default footer