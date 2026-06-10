import React, { useState, useEffect } from "react";
import api from "../utils/api";

const History = () => {
  const [history, setHistory] = useState([]);
  const [viewing, setViewing] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const res = await api.get("/ai/history");

      console.log(res.data);

      setHistory(res.data.history || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleView = (id) => {
    setViewing(viewing === id ? null : id);
  };

  return (
    <div className="relative py-24 w-full h-full items-center justify-center p-4">
      <div className="flex flex-col w-full gap-3">
        <div
          className="text-purple-600 text-center
          font-extrabold text-2xl sm:text-4xl"
        >
          Your Resume History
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
              No resume history found.
            </p>
          ) : (
            history.map((item) => (
              <div
                key={item._id}
                className="px-6 py-4 border-b border-purple-500/20"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-purple-400">
                      Resume Analysis
                    </h3>

                    <p className="text-sm text-gray-400 mt-1">
                      {new Date(
                        item.createdAt
                      ).toLocaleString()}
                    </p>

                    <p className="mt-3 text-gray-700 dark:text-gray-300">
                      {item.summary}
                    </p>

                    {viewing === item._id && (
                      <div className="mt-6 space-y-6">
                        {/* Strengths */}
                        <div>
                          <h4 className="font-semibold text-green-500 text-lg mb-2">
                            Strengths
                          </h4>

                          {item.strengths?.map(
                            (strength, index) => (
                              <p
                                key={index}
                                className="mb-2"
                              >
                                ✅ {strength}
                              </p>
                            )
                          )}
                        </div>

                        {/* Weaknesses */}
                        <div>
                          <h4 className="font-semibold text-red-500 text-lg mb-2">
                            Weaknesses
                          </h4>

                          {item.weaknesses?.map(
                            (weakness, index) => (
                              <p
                                key={index}
                                className="mb-2"
                              >
                                ⚠️ {weakness}
                              </p>
                            )
                          )}
                        </div>

                        {/* Questions */}
                        <div>
                          <h4 className="font-semibold text-purple-400 text-lg mb-2">
                            Interview Questions
                          </h4>

                          {item.questions?.map(
                            (question, index) => (
                              <div
                                key={index}
                                className="mb-3 p-3 rounded-lg border border-purple-500/30"
                              >
                                <span className="font-bold text-purple-400">
                                  Q{index + 1}.
                                </span>{" "}
                                {question}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
                    onClick={() =>
                      handleView(item._id)
                    }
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