// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Footer = ({ showAssessmentButton = true }) => {
//   const navigate = useNavigate();

//   return (
//     <footer className="bg-[#003366] text-white">
//       {/* Top CTA Section */}
//       {showAssessmentButton && (
//         <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center border-b border-blue-800 text-center md:text-left">
//           <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-0">
//             Take <span className="text-orange-600">HealthWise</span> Automation
//             From Vision To Value
//           </h2>
//           <button
//             className="bg-orange-600 text-[#003366] font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition"
//             onClick={() => navigate("/quiz")}
//           >
//             Start Assessment →
//           </button>
//         </div>
//       )}

//       {/* Footer Grid */}
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12">
//         {/* Company */}
//         <div>
//           <h4 className="text-lg font-semibold mb-4 text-orange-600">Company</h4>
//           <ul className="space-y-2 text-sm">
//             <li><a href="#">About Us</a></li>
//             <li><a href="#">Contact Us</a></li>
//             <li><a href="#">Privacy Policy</a></li>
//             <li><a href="#">Terms and Conditions</a></li>
//           </ul>
//         </div>

//         {/* Contact */}
//         <div>
//           <h4 className="text-lg font-semibold mb-4 text-orange-600">Connection Details</h4>
//           <ul className="space-y-2 text-sm">
//             <li>Email - chirag8056.in@gmail.com</li>
//             <li>
//               LinkedIn -{" "}
//               <a
//                 href="https://linkedin.com/in/chiragGoyal"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 chiragGoyal
//               </a>
//             </li>
//             <li>
//               GitHub -{" "}
//               <a
//                 href="https://github.com/student-chiraggoyal"
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 student-chiraggoyal
//               </a>
//             </li>
//             <li>Instagram - @chirag8056.in</li>
//           </ul>
//         </div>

//         {/* Solutions */}
//         <div>
//           <h4 className="text-lg font-semibold mb-4 text-orange-600">Solutions</h4>
//           <ul className="space-y-2 text-sm">
//             <li>Modification</li>
//             <li>OCR API Solutions</li>
//             <li>AI & ML Solutions</li>
//             <li>NLP Solutions</li>
//           </ul>
//         </div>

//         {/* Products */}
//         <div>
//           <h4 className="text-lg font-semibold mb-4 text-orange-600">Products</h4>
//           <ul className="space-y-2 text-sm">
//             <li>Chatbot</li>
//             <li>Live Chat</li>
//             <li>WhatsApp Business</li>
//             <li>Account Reconciliation</li>
//             <li>Digital eSign</li>
//           </ul>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className="text-center text-sm text-blue-200 border-t border-blue-800 py-4">
//         © {new Date().getFullYear()} HealthWise. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;










import React from "react";
import { useNavigate } from "react-router-dom";

const Footer = ({ showAssessmentButton = true }) => {
  const navigate = useNavigate();

  return (
    // <footer className="bg-[#003366] text-white">
      <footer id="contact" className="bg-[#003366] text-white">
      {/* Compact Top CTA Section */}
      {showAssessmentButton && (
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center border-b border-blue-800/80 text-center sm:text-left gap-4">
          <h2 className="text-xl md:text-2xl font-bold">
            Take <span className="text-orange-500">HealthWise</span> AI From Insight To Action
          </h2>
          {/* <button
            className="bg-orange-500 text-white font-semibold px-5 py-2 rounded-full hover:bg-orange-600 text-sm transition shadow-sm whitespace-nowrap"
            onClick={() => navigate("/quiz")}
          >
            Start Assessment →
          </button> */}
        </div>
      )}

      {/* Compact Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 py-6 text-sm">
        {/* Platform */}
        <div>
          <h4 className="text-base font-semibold mb-2.5 text-orange-500">Platform</h4>
          <ul className="space-y-1.5 text-blue-100">
            <li><a href="/#benefits" className="hover:text-white transition">Why HealthWise</a></li>
            <li><a href="/#how-it-works" className="hover:text-white transition">How It Works</a></li>
            <li><a href="/#faq" className="hover:text-white transition">FAQ</a></li>
            <li>
              <button onClick={() => navigate("/quiz")} className="hover:text-white transition">
                Risk Assessment
              </button>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-base font-semibold mb-2.5 text-orange-500">Connection Details</h4>
          <ul className="space-y-1.5 text-blue-100">
            <li>
              Email -{" "}
              <a href="mailto:chirag8056.in@gmail.com" className="hover:text-white underline-offset-2 hover:underline">
                chirag8056.in@gmail.com
              </a>
            </li>
            <li>
              LinkedIn -{" "}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline-offset-2 hover:underline"
              >
                Chirag Goyal
              </a>
            </li>
            <li>
              GitHub -{" "}
              <a
                href="https://github.com/student-chiraggoyal"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline-offset-2 hover:underline"
              >
                student-chiraggoyal
              </a>
            </li>
            <li>Instagram - @chirag8056.in</li>
          </ul>
        </div>

        {/* Capabilities */}
        <div>
          <h4 className="text-base font-semibold mb-2.5 text-orange-500">Capabilities</h4>
          <ul className="space-y-1.5 text-blue-100">
            <li>Pre-Diabetes Risk ML</li>
            <li>Lifestyle Feature Mapping</li>
            <li>Personal Health Analytics</li>
            <li>Preventive Guidance</li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div>
          <h4 className="text-base font-semibold mb-2.5 text-orange-500">Tech Stack</h4>
          <ul className="space-y-1.5 text-blue-100">
            <li>React & Tailwind CSS</li>
            <li>Python & Flask API</li>
            <li>Scikit-Learn Ensemble</li>
            <li>Supabase Auth & DB</li>
          </ul>
        </div>
      </div>

      {/* Compact Copyright */}
      <div className="text-center text-xs text-blue-200 border-t border-blue-800/80 py-3">
        © {new Date().getFullYear()} HealthWise. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
