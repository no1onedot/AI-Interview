import React, { useState, useEffect } from "react";
import api from "../utils/api";

const History = () => {
  const [history, setHistory] = useState([]);
  const [viewing, setViewing] = useState(null);
  const [toggleHistory, setToggleHistory] = useState(true);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = toggleHistory
        ? await api.get("/interview/history")
        : await api.get("/ai/history");

      console.log(res.data);

      setHistory(
        toggleHistory
          ? res.data.sessions || []
          : res.data.history || []
      );
    } catch (error) {
      console.log(error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    setViewing(null);
    fetchHistory();
  }, [toggleHistory]);

  const handleView = (item) => {
    setViewing(
      viewing === item._id ? null : item._id
    );
  };





  return (
    <div className="relative py-24 w-full h-full p-4">
      <div className="flex flex-col w-full gap-3">
        <div className="text-center">
          <h2 className="text-purple-600 font-extrabold text-2xl sm:text-4xl mb-4">
            {toggleHistory
              ? "AI Interview History"
              : "Resume History"}
          </h2>

          <button
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
            onClick={() => setToggleHistory((prev) => !prev)}
          >
            {toggleHistory
              ? "View Resume History"
              : "View AI Interview History"}
          </button>
        </div>

        <div
          className="flex flex-col gap-6 border-2 border-purple-600
          rounded-2xl mx-6 md:mx-16 lg:mx-24 xl:mx-32 py-8
          bg-purple-950/20 backdrop-blur-sm"
        >
          {loading ? (
            <p className="text-center text-purple-400">
              Loading...
            </p>
          ) : history.length === 0 ? (
            <p className="text-center text-purple-400">
              {toggleHistory
                ? "No interview history found."
                : "No resume history found."}
            </p>
          ) : (
            history.map((item) => (
              <div
                key={item._id}
                className="px-6 py-4 border-b border-purple-500/20"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg sm:text-xl text-purple-400">
                      {toggleHistory
                        ? item.role || "AI Interview"
                        : "Resume Analysis"}
                    </h3>

                    <p className="text-sm text-gray-400 mt-1">
                      {new Date(
                        item.createdAt
                      ).toLocaleString()}
                    </p>

                    {item.summary && (
                      <p className="mt-3 text-gray-300">
                        {item.summary}
                      </p>
                    )}

                    {viewing === item._id && (
                      <div className="mt-6">
                        {/* Resume History */}
                        {!toggleHistory && (
                          <div className="space-y-6">
                            <div>
                              <h4 className="font-semibold text-green-500 text-lg mb-2">
                                Strengths
                              </h4>

                              {item.strengths?.map(
                                (strength, index) => (
                                  <p key={index}>
                                    ✅ {strength}
                                  </p>
                                )
                              )}
                            </div>

                            <div>
                              <h4 className="font-semibold text-red-500 text-lg mb-2">
                                Weaknesses
                              </h4>

                              {item.weaknesses?.map(
                                (weakness, index) => (
                                  <p key={index}>
                                    ⚠️ {weakness}
                                  </p>
                                )
                              )}
                            </div>

                            <div>
                              <h4 className="font-semibold text-purple-400 text-lg mb-2">
                                Questions
                              </h4>

                              {item.questions?.map((question, index) => (
                                <div
                                  key={index}
                                  className="mb-2 p-3 rounded border border-purple-500/30"
                                >
                                  Q{index + 1}.{" "}
                                  {typeof question === "string"
                                    ? question
                                    : question.question}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Interview History */}
                        {toggleHistory && (
                          <div className="space-y-6">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="p-3 rounded-lg border border-purple-500/30">
                                <p className="text-gray-400 text-sm">Field</p>
                                <p className="font-semibold">{item.field}</p>
                              </div>

                              <div className="p-3 rounded-lg border border-purple-500/30">
                                <p className="text-gray-400 text-sm">Level</p>
                                <p className="font-semibold">{item.level}</p>
                              </div>

                              <div className="p-3 rounded-lg border border-purple-500/30">
                                <p className="text-gray-400 text-sm">Score</p>
                                <p className="font-semibold text-green-400">
                                  {item.overallScore}/100
                                </p>
                              </div>

                              <div className="p-3 rounded-lg border border-purple-500/30">
                                <p className="text-gray-400 text-sm">Status</p>
                                <p className="font-semibold capitalize">
                                  {item.status}
                                </p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold text-green-500 text-lg mb-2">
                                Strengths
                              </h4>

                              {item.strengths?.map((strength, index) => (
                                <p key={index} className="mb-2">
                                  ✅ {strength}
                                </p>
                              ))}
                            </div>

                            <div>
                              <h4 className="font-semibold text-red-500 text-lg mb-2">
                                Weaknesses
                              </h4>

                              {item.weaknesses?.map((weakness, index) => (
                                <p key={index} className="mb-2">
                                  ⚠️ {weakness}
                                </p>
                              ))}
                            </div>

                            <div>
                              <h4 className="font-semibold text-yellow-500 text-lg mb-2">
                                Recommendations
                              </h4>

                              {item.recommendations?.map((rec, index) => (
                                <p key={index} className="mb-2">
                                  💡 {rec}
                                </p>
                              ))}
                            </div>

                            <div>
                              <h4 className="font-semibold text-purple-400 text-lg mb-4">
                                Interview Questions
                              </h4>

                              {item.questions?.map((q, index) => (
                                <div
                                  key={index}
                                  className="mb-4 p-4 rounded-lg border border-purple-500/30"
                                >
                                  <p className="font-semibold text-purple-300">
                                    Q{index + 1}. {q.question}
                                  </p>

                                  <p className="mt-3">
                                    <span className="font-semibold">
                                      Your Answer:
                                    </span>{" "}
                                    {q.answer}
                                  </p>

                                  <p className="mt-2 text-green-400">
                                    <span className="font-semibold">
                                      Score:
                                    </span>{" "}
                                    {q.score}/10
                                  </p>

                                  <p className="mt-2 text-gray-300">
                                    <span className="font-semibold">
                                      Feedback:
                                    </span>{" "}
                                    {q.feedback}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <button
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() => handleView(item)}
                  >
                    {viewing === item._id
                      ? "Hide"
                      : "View"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default History;