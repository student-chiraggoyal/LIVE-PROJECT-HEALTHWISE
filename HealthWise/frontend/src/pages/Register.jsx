// import { useState } from 'react';
// import { Link, Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import HomeHeader from '../components/HomeHeader';
// import Footer from '../components/Footer';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//     passwordConfirm: ''
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const { register, user } = useAuth();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));

//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.fullName.trim()) {
//       newErrors.fullName = 'Full name is required';
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Email is invalid';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     if (formData.password !== formData.passwordConfirm) {
//       newErrors.passwordConfirm = 'Passwords do not match';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const { success } = await register(
//         formData.email,
//         formData.password,
//         formData.fullName
//       );

//       if (success) {
//         // Redirect handled via auth context
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   if (user) {
//     return <Navigate to="/dashboard" replace />;
//   }

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* ✅ Consistent Header */}
//       <HomeHeader />

//       {/* Form Section */}
//       <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-md w-full space-y-8">
//           <div>
//             <h1 className="text-center text-3xl font-extrabold text-gray-900">HealthWise</h1>
//             <h2 className="mt-6 text-center text-2xl font-bold text-gray-900">Create your account</h2>
//             <p className="mt-2 text-center text-sm text-gray-600">
//               Or{' '}
//               <Link to="/login" className="font-medium text-primary hover:text-blue-500">
//                 sign in to your existing account
//               </Link>
//             </p>
//           </div>

//           <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//             <div className="rounded-md shadow-sm space-y-4">
//               <div>
//                 <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
//                   Full Name
//                 </label>
//                 <input
//                   id="fullName"
//                   name="fullName"
//                   type="text"
//                   autoComplete="name"
//                   required
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   className={`input ${errors.fullName ? 'border-danger' : ''}`}
//                   placeholder="John Doe"
//                 />
//                 {errors.fullName && (
//                   <p className="mt-1 text-sm text-danger">{errors.fullName}</p>
//                 )}
//               </div>

//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                   Email address
//                 </label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   value={formData.email}
//                   onChange={handleChange}
//                   className={`input ${errors.email ? 'border-danger' : ''}`}
//                   placeholder="john@example.com"
//                 />
//                 {errors.email && (
//                   <p className="mt-1 text-sm text-danger">{errors.email}</p>
//                 )}
//               </div>

//               <div>
//                 <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                   Password
//                 </label>
//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                   value={formData.password}
//                   onChange={handleChange}
//                   className={`input ${errors.password ? 'border-danger' : ''}`}
//                   placeholder="********"
//                 />
//                 {errors.password && (
//                   <p className="mt-1 text-sm text-danger">{errors.password}</p>
//                 )}
//               </div>

//               <div>
//                 <label htmlFor="passwordConfirm" className="block text-sm font-medium text-gray-700 mb-1">
//                   Confirm Password
//                 </label>
//                 <input
//                   id="passwordConfirm"
//                   name="passwordConfirm"
//                   type="password"
//                   autoComplete="new-password"
//                   required
//                   value={formData.passwordConfirm}
//                   onChange={handleChange}
//                   className={`input ${errors.passwordConfirm ? 'border-danger' : ''}`}
//                   placeholder="********"
//                 />
//                 {errors.passwordConfirm && (
//                   <p className="mt-1 text-sm text-danger">{errors.passwordConfirm}</p>
//                 )}
//               </div>
//             </div>

//             <div>
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
//                   isLoading ? 'opacity-70 cursor-not-allowed' : ''
//                 }`}
//               >
//                 {isLoading ? (
//                   <span className="absolute left-0 inset-y-0 flex items-center pl-3">
//                     <svg
//                       className="animate-spin h-5 w-5 text-white"
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                       ></path>
//                     </svg>
//                   </span>
//                 ) : null}
//                 Create Account
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* ✅ Consistent Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default Register;












import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import HomeHeader from "../components/HomeHeader";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { register, user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await register(email, password, fullName);
      if (res && !res.success && res.error) {
        setError(res.error.message || "Failed to create account.");
      }
    } catch (err) {
      setError("Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    // <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-purple-50/40 to-orange-50">
    <div
      className="min-h-screen flex flex-col bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `linear-gradient(to bottom right, rgba(239, 246, 255, 0.88), rgba(255, 247, 237, 0.88)), url('https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`,
      }}
    >

      {/* Header */}
      <HomeHeader />

      {/* Main Centered Register Card */}
      <div className="flex-grow flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 sm:p-10 space-y-6">
            {/* Heading */}
            <div className="text-center">
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-orange-600 uppercase bg-orange-100 rounded-full mb-2">
                Get Started
              </span>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Join{" "}
                <span className="bg-gradient-to-r from-blue-700 to-orange-600 text-transparent bg-clip-text">
                  HealthWise
                </span>
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-orange-600 hover:text-orange-500 underline underline-offset-2 transition"
                >
                  Sign in here
                </Link>
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <div className="text-red-700 bg-red-50 border border-red-200 px-4 py-3 rounded-lg text-sm text-center font-medium">
                {error}
              </div>
            )}

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="full-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="Example: John Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="email-address"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email address
                </label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`group relative w-full flex justify-center py-3 px-4 mt-2 border border-transparent text-base font-semibold rounded-lg text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all ${
                  isLoading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isLoading && (
                  <span className="absolute left-0 inset-y-0 flex items-center pl-4">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://w3.org"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                  </span>
                )}
                {isLoading ? "Creating Account..." : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Soft Matching Gradient Footer */}
      <footer className="py-4 text-center text-sm text-gray-700 bg-gradient-to-r from-blue-100 via-purple-50 to-orange-100 border-t border-orange-200/60">
        © 2026 <span className="text-orange-600 font-bold">HealthWise</span>. All rights reserved.
      </footer>
    </div>
  );
};

export default Register;
