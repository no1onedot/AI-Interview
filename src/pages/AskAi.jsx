import React, { useState,useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useThemeContext } from "../context/ThemeContext";
import api from "../utils/api";
import toast from "react-hot-toast";

const AskAi = () => {
  const { isAuthenticated } = useAuth();
  const { theme } = useThemeContext();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [response, setResponse] = useState(() => {
  const saved = localStorage.getItem("latestAnalysis");
  return saved ? JSON.parse(saved) : null;
});

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error("Please login first");
      return;
    }

    if (!file) {
      toast.error("Please select a resume");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("resume", file);

      const res = await api.post(
        "/ai/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResponse(res.data);
      localStorage.setItem(
  "latestAnalysis",
  JSON.stringify(res.data)
);

      
      setFile(null);

      toast.success(
        res.data.message || "Resume analyzed successfully"
      );
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to analyze resume"
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  if(!isAuthenticated) {
    setResponse(null);
    localStorage.removeItem("latestAnalysis");
  }
}, [isAuthenticated]);

  return (
    <div className="relative py-24 w-full h-full items-center justify-center p-4">
      <div className="flex flex-col w-full gap-3">

        <div
          className="text-purple-600 font-extrabold
          text-center text-2xl sm:text-4xl"
        >
          Hello, Let AI Ask You!
        </div>

        {/* Upload Section */}

        <div
          className="flex flex-col  sm:flex-row justify-center gap-10 border-2 border-purple-600
          rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 py-8
          bg-purple-950/20 backdrop-blur-sm
          hover:border-purple-400 transition-all duration-500"
        >
          <div
            className="text-purple-500 font-bold text-center items-center justify-center
            text-xl sm:text-4xl flex "
          >
            Upload Your Resume
          </div>

          <div className="flex items-center justify-center">
            <input
              onChange={(e) =>
                setFile(e.target.files[0])
              }
              type="file"
              accept=".pdf,.doc,.docx"
              id="resume"
              className="hidden"
            />

            <label
              htmlFor="resume"
              className="cursor-pointer font-semibold
              text-lg sm:text-2xl py-4 px-8 rounded-xl
              bg-gradient-to-r from-purple-600 to-violet-500
              hover:scale-110
              hover:shadow-[0_0_30px_rgba(168,85,247,0.7)]
              active:scale-95 transition-all duration-300"
            >
              Choose File
            </label>
          </div>
        </div>

        {/* File + Submit */}

        <div
          className="flex flex-col sm:flex-row justify-center gap-10 border-2 border-purple-600
          rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 py-8
           bg-purple-950/20 backdrop-blur-sm
          hover:border-purple-400 transition-all duration-500"
        >
          <div
            className="text-center text-gray-600
            dark:text-gray-300 mt-4 text-lg sm:text-xl"
          >
            {file
              ? `Selected file: ${file.name}`
              : "No file selected"}
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-4 py-2 px-6 mx-4
            bg-purple-600 hover:bg-purple-700
            text-white rounded-md transition
            disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Submit"}
          </button>
        </div>



        {/* Response Section */}

{response?.analysis && (
  <div
    className="mt-8 p-6 border-2 border-purple-600
    rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32
   space-y-8  bg-purple-950/20 backdrop-blur-sm
          hover:border-purple-400 transition-all duration-500"
  >
    {/* Summary */}

    <div>
      <h2 className="text-xl sm:text-3xl font-bold text-purple-500 mb-4">
        Resume Summary
      </h2>

      <p className="text:md sm:text-lg text-gray-700 dark:text-gray-300">
        {response.analysis.summary}
      </p>
    </div>

    {/* Strengths */}

    <div>
      <h2 className="text-xl sm:text-3xl font-bold text-green-500 mb-4">
        Strengths
      </h2>

      <div className=" text-md sm:text-lg space-y-3">
        {response.analysis.strengths.map(
          (strength, index) => (
            <div
              key={index}
              className="p-3 rounded-lg border border-green-500/40"
            >
              ✅ {strength}
            </div>
          )
        )}
      </div>
    </div>

    {/* Weaknesses */}

    <div>
      <h2 className="text-xl sm:text-3xl font-bold text-red-500 mb-4">
        Areas For Improvement
      </h2>

      <div className=" text-md sm:text-lg space-y-3">
        {response.analysis.weaknesses.map(
          (weakness, index) => (
            <div
              key={index}
              className="p-3 rounded-lg border border-red-500/40"
            >
              ⚠️ {weakness}
            </div>
          )
        )}
      </div>
    </div>

    {/* Questions */}

    <div>
      <h2 className=" text-xl sm:text-3xl font-bold text-purple-500 mb-4">
        Interview Questions
      </h2>

      <div className="text-md sm:text-lg space-y-4">
        {response.analysis.questions.map(
          (question, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-purple-500/40
              bg-purple-900/10"
            >
              <span className="font-bold text-purple-500">
                Q{index + 1}.
              </span>{" "}
              {question}
            </div>
          )
        )}
      </div>
    </div>
  </div>
)}
      </div>
    </div>
  );
};

export default AskAi;