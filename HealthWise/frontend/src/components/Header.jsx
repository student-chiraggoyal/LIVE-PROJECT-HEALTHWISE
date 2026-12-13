// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Header = () => {
//   const { user, logout } = useAuth();
//   const { pathname } = useLocation();

//   const isActive = (path) => pathname === path;

//   return (
//     <header className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
//         {/* Logo */}
//         <Link to="/" className="text-3xl font-bold text-orange-600">
//           @HealthWise
//         </Link>

//         {/* Navigation */}
//         <nav className="flex items-center gap-8 font-medium text-gray-700 text-lg">
//           <Link
//             to="/"
//             className={`hover:text-orange-600 transition ${
//               isActive("/") ? "text-orange-600 font-semibold" : ""
//             }`}
//           >
//             Home
//           </Link>

//           <Link
//             to="/quiz"
//             className={`hover:text-orange-600 transition ${
//               isActive("/quiz") ? "text-orange-600 font-semibold" : ""
//             }`}
//           >
//             Quiz
//           </Link>

//           <Link
//             to="/dashboard"
//             className={`hover:text-orange-600 transition ${
//               isActive("/dashboard") ? "text-orange-600 font-semibold" : ""
//             }`}
//           >
//             Dashboard
//           </Link>

//           <Link
//             to="/history"
//             className={`hover:text-orange-600 transition ${
//               isActive("/history") ? "text-orange-600 font-semibold" : ""
//             }`}
//           >
//             History
//           </Link>

//           <Link
//             to="/recommendations"
//             className={`hover:text-orange-600 transition ${
//               isActive("/recommendations") ? "text-orange-600 font-semibold" : ""
//             }`}
//           >
//             Recommendations
//           </Link>

//           {/* User Info & Auth Actions */}
//           {user ? (
//             <>
//               <span className="hidden md:block text-gray-600 text-sm">
//                 Welcome,{" "}
//                 <span className="font-semibold">
//                   {user.user_metadata?.full_name || user.email}
//                 </span>
//               </span>
//               <button
//                 onClick={logout}
//                 className="bg-red-500 text-white px-4 py-1.5 rounded hover:bg-red-600 text-sm transition"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <Link
//               to="/login"
//               className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 text-sm transition"
//             >
//               Login / Sign Up
//             </Link>
//           )}
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Header;





import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => pathname === path;

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="bg-white/80 backdrop-blur-md py-3.5 shadow-sm border-b border-orange-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
        {/* Brand Logo (Same as HomeHeader) */}
        <Link to="/" className="flex items-center gap-3.5 select-none">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-md shadow-orange-200">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-2xl font-bold tracking-tight text-orange-600">
                Health<span className="">Wise</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 rounded">
                AI
              </span>
            </div>
            <span className="text-xs font-medium text-gray-500 tracking-wide">
              Predictive Diabetes Intelligence
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center gap-7 font-medium text-gray-700 text-base">
          <Link
            to="/"
            className={`hover:text-orange-600 transition ${
              isActive("/") ? "text-orange-600 font-semibold" : ""
            }`}
          >
            Home
          </Link>

          <Link
            to="/quiz"
            className={`hover:text-orange-600 transition ${
              isActive("/quiz") ? "text-orange-600 font-semibold" : ""
            }`}
          >
            Quiz
          </Link>

          <Link
            to="/dashboard"
            className={`hover:text-orange-600 transition ${
              isActive("/dashboard") ? "text-orange-600 font-semibold" : ""
            }`}
          >
            Dashboard
          </Link>

          <Link
            to="/history"
            className={`hover:text-orange-600 transition ${
              isActive("/history") ? "text-orange-600 font-semibold" : ""
            }`}
          >
            History
          </Link>

          <Link
            to="/recommendations"
            className={`hover:text-orange-600 transition ${
              isActive("/recommendations") ? "text-orange-600 font-semibold" : ""
            }`}
          >
            Recommendations
          </Link>

          {/* User Info & Auth Actions */}
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium text-base">
                Welcome{" "}
                <span className="font-bold text-orange-600">
                  {user.user_metadata?.full_name || user.email?.split("@")[0]}
                </span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded-md text-sm transition-all"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-1.5 rounded-md text-sm transition-all"
            >
              Login / Sign Up
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
