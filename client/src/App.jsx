// import React from 'react';
// import { BrowserRouter, Link, Route, Routes, Navigate } from 'react-router-dom';

// import icon from './assets/icon.png';   
// import { CreatePost } from './pages';

// const App = () => (
//   <BrowserRouter>
//     {/* FULL APP BACKGROUND */}
//     <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white">

//       {/* HEADER */}
//       <header className="w-full flex justify-between items-center px-6 py-4 border-b border-white/10 backdrop-blur">
//         <Link to="/create-post">
//           <div className="flex items-center gap-2">
//             <img
//               src={icon}
//               alt="Nyxel-AI logo"
//               className="h-9 w-9 object-contain"
//             />
//             <h2 className="text-2xl font-bold tracking-wide">
//               Nyxel<span className="text-cyan-400">-AI</span>
//             </h2>
//           </div>
//         </Link>

//         <span className="text-sm text-gray-300">
//           Futuristic AI Image Generator
//         </span>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="w-full min-h-[calc(100vh-72px)]">
//         <Routes>
//           {/* Redirect root → create page */}
//           <Route path="/" element={<Navigate to="/create-post" />} />

//           {/* Create page */}
//           <Route path="/create-post" element={<CreatePost />} />
//         </Routes>
//       </main>
//     </div>
//   </BrowserRouter>
// );

// export default App;


import React from 'react';
import { BrowserRouter, Link, Route, Routes, Navigate } from 'react-router-dom';

import icon from './assets/icon.png';
import CreatePost from './pages/CreatePost.jsx';  // FIXED IMPORT

const App = () => (
  <BrowserRouter>
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white">

      <header className="w-full flex justify-between items-center px-6 py-4 border-b border-white/10 backdrop-blur">
        <Link to="/create-post">
          <div className="flex items-center gap-2">
            <img
              src={icon}
              alt="Nyxel-AI logo"
              className="h-9 w-9 object-contain"
            />
            <h2 className="text-2xl font-bold tracking-wide">
              Nyxel<span className="text-cyan-400">-AI</span>
            </h2>
          </div>
        </Link>

        <span className="text-sm text-gray-300">
          Futuristic AI Image Generator
        </span>
      </header>

      <main className="w-full min-h-[calc(100vh-72px)]">
        <Routes>
          <Route path="/" element={<Navigate to="/create-post" />} />
          <Route path="/create-post" element={<CreatePost />} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
);

export default App;
