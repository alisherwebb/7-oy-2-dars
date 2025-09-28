import React from "react";

function Footer() {
  return (
    <footer className="footer justify-center sm:footer-horizontal bg-neutral text-neutral-content items-center px-6 p-4">
      <div className="container">
        <aside className="grid-flow-col items-center">
          <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
        </aside> 
      </div>
    </footer>
  );
}

export default Footer;
