// import React from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   LabelList,
//   Legend,
// } from "recharts";

// const recommendedValues = {
//   glucose: 100,
//   bloodPressure: 80,
//   skinThickness: 20,
//   insulin: 85,
//   bmi: 25,
//   diabetesPedigreeFunction: 0.5,
// };

// const units = {
//   glucose: "mg/dL",
//   bloodPressure: "mm Hg",
//   bmi: "kg/m²",
//   skinThickness: "mm",
//   insulin: "mu U/ml",
//   diabetesPedigreeFunction: "",
// };

// const formatLabel = (key) =>
//   key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());

// const Dashboard = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const prediction = location?.state?.prediction;
//   const clinicalData = location?.state?.clinicalData;
//   const pathname = location?.pathname;

//   if (!prediction || !clinicalData) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-xl font-semibold text-gray-700">
//             No prediction data found.
//           </h2>
//           <button
//             className="btn btn-primary mt-4"
//             onClick={() => navigate("/quiz")}
//           >
//             Take Assessment
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const chartData = Object.keys(recommendedValues).map((key) => ({
//     name: key,
//     actual: clinicalData[key] ?? 0,
//     recommended: recommendedValues[key],
//   }));

//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* Navigation Tabs */}
//       <div className="bg-gradient-to-r from-blue-100 to-orange-100 border-gray-300 py-4 px-6 flex items-center justify-between rounded-3xl text-xl font-semibold text-[#003366]">
//         <div className="flex gap-9">
//           <button
//             onClick={() => navigate("/dashboard")}
//             className={`hover:underline ${
//               pathname === "/dashboard" ? "text-orange-600" : ""
//             }`}
//           >
//             Dashboard
//           </button>
//           <button
//             onClick={() => navigate("/history")}
//             className={`hover:underline ${
//               pathname === "/history" ? "text-orange-600" : ""
//             }`}
//           >
//             History
//           </button>
//         </div>
//         <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
//           <h2 className="text-xl font-bold bg-gradient-to-r from-blue-700 via-rose-600 to-purple-800 text-transparent bg-clip-text">
//             Your Health Overview
//           </h2>
//         </div>
//       </div>

//       <main className="flex-grow px-4 py-8 max-w-5xl mx-auto">
//         {/* Assessment Result */}
//         <div
//           className={`p-6 mb-8 rounded-xl shadow-md border-l-4 ${
//             prediction.prediction === "Diabetic"
//               ? "bg-red-50 border-danger"
//               : "bg-green-50 border-secondary"
//           }`}
//         >
//           <div className="flex justify-between items-start">
//             <div>
//               <h2 className="text-xl font-semibold text-gray-800">
//                 Your Assessment Result
//               </h2>
//               <p className="text-3xl font-bold mt-2 mb-3 text-gray-900">
//                 {prediction.prediction === "Diabetic" ? "High Risk" : "Low Risk"}
//               </p>
//               <p className="text-gray-700">{prediction.message}</p>
//               <div className="mt-4 flex gap-3">
//                 <button
//                   onClick={() => navigate("/quiz")}
//                   className="btn btn-primary"
//                 >
//                   New Assessment
//                 </button>
//                 <button
//                   onClick={() => navigate("/recommendation")}
//                   className="btn bg-green-600 text-white hover:bg-green-700"
//                 >
//                   Get Recommendations
//                 </button>
//               </div>
//             </div>
//             <div
//               className={`text-white rounded-full h-20 w-20 flex items-center justify-center text-2xl font-bold ${
//                 prediction.prediction === "Diabetic"
//                   ? "bg-danger"
//                   : "bg-secondary"
//               }`}
//             >
//               {Math.round(prediction.probability * 100)}%
//             </div>
//           </div>
//         </div>

//         {/* Chart */}
//         <div className="bg-white rounded-xl shadow p-6">
//           <h3 className="text-lg font-bold mb-4">
//             Actual vs Recommended Clinical Features
//           </h3>
//           <p className="text-sm text-gray-600 mb-3">
//             Blue bars show your predicted clinical metrics. Green bars are
//             healthy recommended ranges.
//           </p>
//           <ResponsiveContainer width="100%" height={350}>
//             <BarChart
//               layout="vertical"
//               data={chartData}
//               margin={{ top: 10, right: 30, left: 50, bottom: 10 }}
//             >
//               <XAxis type="number" domain={[0, "auto"]} />
//               <YAxis
//                 type="category"
//                 dataKey="name"
//                 width={160}
//                 tickFormatter={formatLabel}
//               />
//               <Tooltip
//                 formatter={(val, name) => [
//                   `${Number(val).toFixed(1)} ${units[name] || ""}`,
//                   name,
//                 ]}
//               />
//               <Legend />
//               <Bar dataKey="actual" fill="#3182ce" name="Actual">
//                 <LabelList
//                   dataKey="actual"
//                   position="right"
//                   formatter={(val, entry) => {
//                     const key = entry?.name || "";
//                     return `${Number(val).toFixed(1)} ${units[key] || ""}`;
//                   }}
//                 />
//               </Bar>
//               <Bar dataKey="recommended" fill="#82ca9d" name="Recommended" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Interpretation Table */}
//         <div className="mt-8 bg-gradient-to-r from-blue-100 via-green-100 to-gray-100 p-6 rounded-xl shadow">
//           <h4 className="text-md font-semibold mb-3">Interpretation Table</h4>
//           <div className="overflow-hidden rounded-xl border border-gray-600">
//             <table className="min-w-full table-auto text-sm text-left">
//               <thead>
//                 <tr>
//                   <th className="p-2 border border-gray-400 rounded-3xl">Metric</th>
//                   <th className="p-2 border border-gray-400">Your Value</th>
//                   <th className="p-2 border border-gray-400">Recommended</th>
//                   <th className="p-2 border border-gray-400">Units</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {chartData.map((item) => (
//                   <tr key={item.name}>
//                     <td className="p-2 border border-gray-400">{formatLabel(item.name)}</td>
//                     <td className="p-2 border border-gray-400">{item.actual.toFixed(1)}</td>
//                     <td className="p-2 border border-gray-400">{item.recommended}</td>
//                     <td className="p-2 border border-gray-400">{units[item.name]}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Info Cards */}
//         <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-primary">
//             <h2 className="font-bold text-lg mb-2">What is Diabetes?</h2>
//             <p className="text-gray-700">
//               Diabetes is a chronic health condition that affects how your body
//               turns food into energy. With diabetes, your body either doesn't
//               make enough insulin or can't use it properly.
//             </p>
//           </div>
//           <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-secondary">
//             <h2 className="font-bold text-lg mb-2">About Our Prediction Model</h2>
//             <p className="text-gray-700">
//               Our model predicts diabetes risk by converting lifestyle data into
//               clinical insights. It is intended for awareness and early
//               self-assessment, not a medical diagnosis.
//             </p>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Legend,
} from "recharts";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { predictionService } from "../services/supabaseClient";

const recommendedValues = {
  glucose: 100,
  bloodPressure: 80,
  skinThickness: 20,
  insulin: 85,
  bmi: 25,
  diabetesPedigreeFunction: 0.5,
};

const units = {
  glucose: "mg/dL",
  bloodPressure: "mm Hg",
  bmi: "kg/m²",
  skinThickness: "mm",
  insulin: "mu U/ml",
  diabetesPedigreeFunction: "",
};

const formatLabel = (key) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [prediction, setPrediction] = useState(
    location?.state?.prediction || null,
  );
  const [clinicalData, setClinicalData] = useState(
    location?.state?.clinicalData || null,
  );
  const [loading, setLoading] = useState(!location?.state?.prediction);

  useEffect(() => {
    const loadLatestPrediction = async () => {
      if (prediction && clinicalData) {
        setLoading(false);
        return;
      }
      try {
        const history = await predictionService.getPredictionHistory();
        if (history && history.length > 0) {
          const latest = history[0];
          const prob = Number(latest.probability);
          const isDiabetic = latest.result === "Diabetic";
          setPrediction({
            prediction: latest.result,
            probability: prob,
            message: isDiabetic
              ? `The person is diabetic with a probability of ${(prob * 100).toFixed(2)}%.`
              : `The person is not diabetic. However, there is a ${(prob * 100).toFixed(2)}% risk of developing diabetes in the future.`,
          });
          setClinicalData(latest.input_data);
        }
      } catch (err) {
        console.error("Failed to fetch latest dashboard record:", err);
      } finally {
        setLoading(false);
      }
    };

    loadLatestPrediction();
  }, [prediction, clinicalData]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <div className="w-14 h-14 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer showAssessmentButton={false} />
      </div>
    );
  }

  if (!prediction || !clinicalData) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-100 to-blue-100">
        <Header />

        <main className="flex-grow max-w-4xl w-full mx-auto py-10 px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-orange-800">
              Your Health Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Track your pre-diabetes risk score, clinical biomarkers, and
              personalized health insights.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-orange-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
              <svg
                xmlns="http://w3.org"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              No Predictions Yet
            </h2>
            <p className="mt-2 text-gray-600 max-w-lg mx-auto">
              You haven&apos;t completed a diabetes risk assessment yet. Follow
              these 3 quick steps to unlock your personalized health analytics:
            </p>

            {/* 3-Step Guide */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 text-left">
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100">
                <span className="inline-block px-2.5 py-0.5 text-xs font-bold bg-blue-600 text-white rounded-full mb-2">
                  Step 1
                </span>
                <h3 className="font-bold text-gray-800 text-sm">
                  Take Lifestyle Quiz
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Answer simple questions about your daily diet, sleep,
                  activity, and family history in under 2 minutes.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-100">
                <span className="inline-block px-2.5 py-0.5 text-xs font-bold bg-orange-600 text-white rounded-full mb-2">
                  Step 2
                </span>
                <h3 className="font-bold text-gray-800 text-sm">
                  AI Risk Analysis
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Our ML model maps your habits to clinical metrics like
                  glucose, insulin, and BMI to predict risk.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <span className="inline-block px-2.5 py-0.5 text-xs font-bold bg-emerald-600 text-white rounded-full mb-2">
                  Step 3
                </span>
                <h3 className="font-bold text-gray-800 text-sm">
                  View Charts & Tips
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Compare your metrics against healthy benchmarks and get
                  actionable preventive recommendations.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/quiz")}
              className="mt-8 px-8 py-3 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-semibold rounded-lg shadow-md transition"
            >
              Start Your First Assessment →
            </button>
          </div>
        </main>

        <Footer showAssessmentButton={false} />
      </div>
    );
  }

  const chartData = Object.keys(recommendedValues).map((key) => ({
    name: key,
    actual: Number(clinicalData[key] ?? 0),
    recommended: recommendedValues[key],
  }));

  const isDiabetic = prediction.prediction === "Diabetic";

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow px-4 py-8 max-w-5xl w-full mx-auto">
        <div className="bg-gradient-to-r from-blue-100 to-orange-100 py-4 px-6 mb-8 rounded-2xl shadow-xs text-center">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-700 via-rose-600 to-purple-800 text-transparent bg-clip-text">
            Your Health Overview
          </h2>
        </div>

        <div
          className={`p-6 mb-8 rounded-xl shadow-md border-l-4 ${
            isDiabetic
              ? "bg-red-50 border-red-500"
              : "bg-green-50 border-emerald-500"
          }`}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Your Assessment Result
              </h2>
              <p className="text-3xl font-bold mt-2 mb-3 text-gray-900">
                {isDiabetic ? "High Risk" : "Low Risk"}
              </p>
              <p className="text-gray-700">{prediction.message}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/quiz")}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition"
                >
                  New Assessment
                </button>
                <button
                  onClick={() =>
                    navigate("/recommendations", { state: { isDiabetic } })
                  }
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition"
                >
                  Get Recommendations
                </button>
              </div>
            </div>
            <div
              className={`text-white rounded-full h-20 w-20 shrink-0 flex items-center justify-center text-2xl font-bold shadow ${
                isDiabetic ? "bg-red-500" : "bg-emerald-500"
              }`}
            >
              {Math.round(prediction.probability * 100)}%
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-bold mb-2">
            Actual vs Recommended Clinical Features
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Blue bars show your predicted clinical metrics. Green bars are
            healthy recommended ranges.
          </p>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              layout="vertical"
              data={chartData}
              margin={{ top: 10, right: 40, left: 50, bottom: 10 }}
            >
              <XAxis type="number" domain={[0, "auto"]} />
              <YAxis
                type="category"
                dataKey="name"
                width={160}
                tickFormatter={formatLabel}
              />
              <Tooltip
                formatter={(val, name) => [`${Number(val).toFixed(1)}`, name]}
              />
              <Legend />
              <Bar dataKey="actual" fill="#3182ce" name="Actual">
                <LabelList
                  dataKey="actual"
                  position="right"
                  formatter={(val) => `${Number(val).toFixed(1)}`}
                />
              </Bar>
              <Bar dataKey="recommended" fill="#82ca9d" name="Recommended" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-100 via-green-100 to-gray-100 p-6 rounded-xl shadow">
          <h4 className="text-md font-semibold mb-3">Interpretation Table</h4>
          <div className="overflow-x-auto rounded-xl border border-gray-400 bg-white">
            <table className="min-w-full table-auto text-sm text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border-b border-gray-300">Metric</th>
                  <th className="p-3 border-b border-gray-300">Your Value</th>
                  <th className="p-3 border-b border-gray-300">Recommended</th>
                  <th className="p-3 border-b border-gray-300">Units</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((item) => (
                  <tr key={item.name} className="hover:bg-gray-50">
                    <td className="p-3 border-b border-gray-200 font-medium">
                      {formatLabel(item.name)}
                    </td>
                    <td className="p-3 border-b border-gray-200">
                      {item.actual.toFixed(1)}
                    </td>
                    <td className="p-3 border-b border-gray-200">
                      {item.recommended}
                    </td>
                    <td className="p-3 border-b border-gray-200">
                      {units[item.name]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-blue-600">
            <h2 className="font-bold text-lg mb-2">What is Diabetes?</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Diabetes is a chronic health condition that affects how your body
              turns food into energy. With diabetes, your body either does not
              make enough insulin or cannot use it properly.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-emerald-600">
            <h2 className="font-bold text-lg mb-2">
              About Our Prediction Model
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Our machine learning ensemble maps daily lifestyle habits such as
              sleep, physical activity, diet, and family history into clinical
              biomarkers to estimate pre-diabetes risk accurately.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-orange-500">
            <h2 className="font-bold text-lg mb-2">
              Why Early Detection Matters
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Identifying pre-diabetes early allows you to reverse or delay
              progression through targeted dietary changes, regular exercise,
              and weight management before complications arise.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-purple-600">
            <h2 className="font-bold text-lg mb-2">
              Understanding Your Metrics
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Comparing your estimated glucose, BMI, and insulin levels against
              healthy clinical benchmarks helps highlight which lifestyle areas
              need immediate attention.
            </p>
          </div>
        </div>
      </main>

      <Footer showAssessmentButton={false} />
    </div>
  );
};

export default Dashboard;
