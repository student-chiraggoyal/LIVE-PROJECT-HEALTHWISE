// import React from "react";
// import { Link } from "react-router-dom";

// const HomeHeader = () => {
//   return (
//     <header className="bg-gradient-to-r bg-white py-4 shadow-md rounded-b-xl sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center">
//         {/* Brand */}
//         <Link to="/" className="text-3xl font-bold text-orange-600 tracking-wide">
//           @HealthWise
//         </Link>

//         {/* Navigation */}
//         <nav className="flex flex-wrap items-center gap-10 mt-2 md:mt-0 text-l font-medium text-gray-700">
//           <a
//             href="/#benefits"
//             className="hover:text-orange-600 transition"
//           >
//             Why Use Our Tool
//           </a>
//           <a
//             href="/#how-it-works"
//             className="hover:text-orange-600 transition"
//           >
//             How It Works
//           </a>
//           <a
//             href="/#faq"
//             className="hover:text-orange-600 transition"
//           >
//             FAQ
//           </a>
//           <Link
//             to="/quiz"
//             className="hover:text-orange-600 transition"
//           >
//             Let's Connect
//           </Link>
//           <Link
//             to="/login"
//             className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-1.5 rounded-md transition-all"
//           >
//             Login / Sign Up
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default HomeHeader;



import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HomeHeader = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isAuthPage = pathname === "/login" || pathname === "/register";

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const BrandLogo = () => (
    <div className="flex items-center gap-3.5 select-none">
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
    </div>
  );

  return (
    <header className="bg-white/80 backdrop-blur-md py-3.5 shadow-sm border-b border-orange-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
        {/* Brand Section */}
        {isAuthPage ? (
          <BrandLogo />
        ) : (
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <BrandLogo />
          </Link>
        )}

        {/* Right Side Controls */}
        {isAuthPage ? (
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 text-xs font-semibold text-blue-700">
              <svg
                className="w-3.5 h-3.5 text-blue-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <span>Encrypted & Private</span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-50 to-rose-50 border border-orange-200/80 shadow-xs text-xs font-semibold text-gray-700">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>ML Risk Engine Active</span>
            </div>
          </div>
        ) : (
          <nav className="flex flex-wrap items-center gap-8 mt-2 md:mt-0 text-base font-medium text-gray-700">
            <a href="/#benefits" className="hover:text-orange-600 transition">
              Why Use Our Tool
            </a>
            <a href="/#how-it-works" className="hover:text-orange-600 transition">
              How It Works
            </a>
            <a href="/#faq" className="hover:text-orange-600 transition">
              FAQ
            </a>
            <a href="/#contact" className="hover:text-orange-600 transition">
              Let's Connect
            </a>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">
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
                className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-1.5 rounded-md transition-all"
              >
                Login / Sign Up
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default HomeHeader;

