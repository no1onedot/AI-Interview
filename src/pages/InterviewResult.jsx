import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

const InterviewResult = () => {
  const { sessionId } = useParams();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResult();
  }, []);

  const fetchResult = async () => {
    try {
      const res = await api.get(
        `/interview/result/${sessionId}`
      );

      setResult(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-xl">
        Loading Result...
      </div>
    );
  }

  if (!result) {
    return (
      <div className="py-24 text-center text-xl">
        Result Not Found
      </div>
    );
  }

  return (
    <div className="py-24 px-4">
      <div className="max-w-5xl mx-auto border-2 border-purple-600 rounded-2xl p-8 bg-purple-950/20">

        <h1 className="text-4xl font-bold text-center text-purple-500 mb-8">
          Interview Report
        </h1>

        {/* Score */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">
            Overall Score
          </h2>

          <div className="text-5xl text-purple-400 font-bold">
            {result.overallScore}/100
          </div>
        </div>

        {/* Strengths */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">
            Strengths
          </h2>

          <ul className="space-y-2">
            {result.strengths?.map(
              (item, index) => (
                <li key={index}>
                  ✅ {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">
            Weaknesses
          </h2>

          <ul className="space-y-2">
            {result.weaknesses?.map(
              (item, index) => (
                <li key={index}>
                  ❌ {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Recommendations */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">
            Recommendations
          </h2>

          <ul className="space-y-2">
            {result.recommendations?.map(
              (item, index) => (
                <li key={index}>
                  📌 {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Questions */}
        <div>
          <h2 className="text-2xl font-bold mb-6">
            Interview History
          </h2>

          <div className="space-y-6">
            {result.questions?.map(
              (q, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4"
                >
                  <p>
                    <strong>
                      Question {index + 1}:
                    </strong>{" "}
                    {q.question}
                  </p>

                  <p className="mt-2">
                    <strong>Answer:</strong>{" "}
                    {q.answer}
                  </p>

                  <p className="mt-2">
                    <strong>Feedback:</strong>{" "}
                    {q.feedback}
                  </p>

                  <p className="mt-2 text-purple-500">
                    <strong>Score:</strong>{" "}
                    {q.score}/10
                  </p>
                </div>
              )
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default InterviewResult;