import React from "react";

const PublicLayout = ({ children }) => {

  return (
    <div>

      {/* HEADER */}
      <header style={{
        padding: "15px 20px",
        background: "#163E73",
        color: "#fff"
      }}>
        <h2>AL Mustafa Online Academy</h2>
      </header>


      {/* MAIN CONTENT */}
      <main style={{ padding: "20px" }}>
        {children}
      </main>


      {/* FOOTER */}
      <footer style={{
        padding: "15px",
        background: "#f3f4f6",
        textAlign: "center"
      }}>
        © 2025 AL Mustafa Online Academy
      </footer>

    </div>
  );

};

export default PublicLayout;