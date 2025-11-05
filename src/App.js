// // src/App.js
// import React from "react";
// import "./App.css";

// function App() {
//   return (
//     <div className="App">
//       <header className="header">
//         <h1>Hithashree K V</h1>
//         <p>Web Developer | Data Science Enthusiast | Learner</p>
//         <a href="#contact" className="btn">Contact Me</a>
//       </header>

//       <section id="about" className="section">
//         <h2>About Me</h2>
//         <p>
//            Dedicated and self-motivated CSE (Data Science) undergraduate with a strong interest in solving real-world
//  problems through technology. Eager to contribute meaningfully while continuously evolving both personally
//  and professionally.
//         </p>
//       </section>
//       <section id="projects" className="section">
//         <h2>Projects</h2>
//         <div className="project-card">
//           <h3>LivScore: Urban Livability Index Prediction System</h3>
//           <p>LivScore is a web-based analytical platform that evaluates and predicts the livability of cities using machine learning models. It processes data on sustainability, infrastructure, and technology indicators to generate livability scores and visualizes them through an interactive and user-friendly dashboard for city comparison and analysis.</p>
          
//         </div>
//         <div className="project-card">
//           <h3>Multi-Company LPG Delivery Management System</h3>
//           <p>A centralized web application developed to manage LPG distribution across multiple companies. The system enables customers to book cylinders, track deliveries, and view order history, while administrators can monitor operations, assign delivery personnel, and analyze performance for improved efficiency and transparency.</p>
//           <a href="https://github.com/HithashreeKV/lpg-management-system.git" target="_blank" rel="noreferrer">View on GitHub</a>
//         </div>
//         <div className="project-card">
//           <h3>Waste Management and Prioritized Complaint Handling System</h3>
//           <p>This project focuses on efficient waste complaint management through a queue-based system that ensures fair and prioritized resolution. Users can register complaints with image uploads and location details, and administrators can monitor, manage, and resolve issues in real time through a dedicated dashboard and Postman integration.</p>
//           <a href="https://github.com/HithashreeKV/waste-management.git" target="_blank" rel="noreferrer">View on GitHub</a>
//         </div>
//         <div className="project-card">
//           <h3>Food Delivery Management System (Backend)</h3>
//           <p>A backend application designed using Node.js and MongoDB to handle the complete food ordering and delivery workflow. It features role-based access for users, admins, and delivery agents, supporting order placement, tracking, delivery updates, and management operations with secure and optimized database handling.</p>
//           <a href="https://github.com/HithashreeKV/Food-Delivery-Backend-with-Order-Management.git" target="_blank" rel="noreferrer">View on GitHub</a>
//         </div>
//       </section>

//       <section id="contact" className="section">
//         <h2>Contact</h2>
//         <p>Email: <a href="mailto:karkunjahithashree@gmail.com">karkunjahithashree@gmail.com</a></p>
//         <p>LinkedIn: <a href="https://www.linkedin.com/in/hithashree-k-v-58778826a" target="_blank" rel="noreferrer">https://www.linkedin.com/in/hithashree-k-v-58778826a</a></p>
//         <p>GitHub: <a href="https://github.com/HithashreeKV" target="_blank" rel="noreferrer">https://github.com/HithashreeKV</a></p>
//       </section>

//       <footer>
//         <p>© 2025 Hithashree K V</p>
//       </footer>
//     </div>
//   );
// }

// export default App;


// src/App.js
import React from "react";
import "./App.css";
import profile from "./profilephoto.jpg"; // ← optional: place your photo in src folder with this name

function App() {
  return (
    <div className="App">
      <header className="header">
  <div className="header-content">
    <img src={profile} alt="Profile" className="profile-pic" />
    <div className="text-content">
      <h1>Hithashree K V</h1>
      <p className="subtitle">CSE (Data Science) Student | Aspiring Software Engineer</p>
      <a href="#contact" className="btn">Contact Me</a>
    </div>
  </div>
</header>


      <section id="about" className="section about">
        <h2>About Me</h2>
        <p>
          Dedicated and self-motivated CSE (Data Science) undergraduate with a strong interest in solving
          real-world problems through technology. Eager to contribute meaningfully while continuously evolving
          both personally and professionally.
        </p>
      </section>

      <section id="projects" className="section projects">
        <h2>Projects</h2>
        <div className="project-grid">

          <div className="project-card">
            <h3>LivScore: Urban Livability Index Prediction System</h3>
            <p>
              LivScore is a web-based analytical platform that evaluates and predicts the livability of cities using machine learning models. It processes data on sustainability, infrastructure, and technology indicators to generate livability scores and visualizes them through an interactive and user-friendly dashboard for city comparison and analysis.
            </p>
          </div>

          <div className="project-card">
            <h3>Multi-Company LPG Delivery Management System</h3>
            <p>
              A centralized web application developed to manage LPG distribution across multiple companies. The system enables customers to book cylinders, track deliveries, and view order history, while administrators can monitor operations, assign delivery personnel, and analyze performance for improved efficiency and transparency.
            </p>
            <a href="https://github.com/HithashreeKV/lpg-management-system.git" target="_blank" rel="noreferrer">View on GitHub</a>
          </div>

          <div className="project-card">
            <h3>Waste Management and Prioritized Complaint Handling System</h3>
            <p>
              This project focuses on efficient waste complaint management through a queue-based system that ensures fair and prioritized resolution. Users can register complaints with image uploads and location details, and administrators can monitor, manage, and resolve issues in real time through a dedicated dashboard and Postman integration.
            </p>
            <a href="https://github.com/HithashreeKV/waste-management.git" target="_blank" rel="noreferrer">View on GitHub</a>
          </div>

          <div className="project-card">
            <h3>Food Delivery Management System (Backend)</h3>
            <p>
              A backend application designed using Node.js and MongoDB to handle the complete food ordering and delivery workflow. It features role-based access for users, admins, and delivery agents, supporting order placement, tracking, delivery updates, and management operations with secure and optimized database handling.
            </p>
            <a href="https://github.com/HithashreeKV/Food-Delivery-Backend-with-Order-Management.git" target="_blank" rel="noreferrer">View on GitHub</a>
          </div>

        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact</h2>
        <p>Personal Email ID: <a href="mailto:karkunjahithashree@gmail.com">karkunjahithashree@gmail.com</a></p>
        <p>College Email ID: <a href="mailto:hithashree.ds22@sahyadri.edu.in">hithashree.ds22@sahyadri.edu.in</a></p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/hithashree-k-v-58778826a" target="_blank" rel="noreferrer">linkedin.com/in/hithashree-k-v-58778826a</a></p>
        <p>GitHub: <a href="https://github.com/HithashreeKV" target="_blank" rel="noreferrer">github.com/HithashreeKV</a></p>
      </section>

      <footer>
        <p>© 2025 Hithashree K V</p>
      </footer>
    </div>
  );
}

export default App;
