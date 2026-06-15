import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api"; // adjust path
import toast from "react-hot-toast";

const AiInterview = () => {
const navigate = useNavigate();

const [started, setStarted] = useState(false);
const [interviewCompleted, setInterviewCompleted] =
  useState(false);

const [messages, setMessages] = useState([]);
const [input, setInput] = useState("");
const [sessionId, setSessionId] = useState(null);
const [loading, setLoading] = useState(false);
useEffect(() => {
  loadInterview();
}, []);
const loadInterview = async () => {
  try {
    const res = await api.get(
      "/interview/active"
    );

    const session = res.data.session;

    setStarted(true);
    setSessionId(session._id);

    const msgs = [];

    session.questions.forEach((q) => {
      msgs.push({
        role: "ai",
        text: q.question,
      });

      if (q.answer) {
        msgs.push({
          role: "user",
          text: q.answer,
        });
      }

      if (q.feedback) {
        msgs.push({
          role: "ai",
          text: `Feedback: ${q.feedback}`,
        });
      }
    });

    setMessages(msgs);

  } catch {
    // No active interview found
  }
};
/* Back Button Protection */
useEffect(() => {
  if (
    !started ||
    !sessionId ||
    interviewCompleted
  ) {
    return;
  }

  window.history.pushState(
    null,
    "",
    window.location.href
  );

  const handlePopState = () => {
    const leave = window.confirm(
      "Interview is in progress. Leaving this page will end the interview. Continue?"
    );

    if (!leave) {
      window.history.pushState(
        null,
        "",
        window.location.href
      );
    }
  };

  window.addEventListener(
    "popstate",
    handlePopState
  );

  return () => {
    window.removeEventListener(
      "popstate",
      handlePopState
    );
  };
}, [
  started,
  sessionId,
  interviewCompleted,
]);

/* Refresh / Close Tab Protection */
useEffect(() => {
  const handleBeforeUnload = (e) => {
    if (
      started &&
      sessionId &&
      !interviewCompleted
    ) {
      e.preventDefault();
      e.returnValue = "";
    }
  };

  window.addEventListener(
    "beforeunload",
    handleBeforeUnload
  );

  return () => {
    window.removeEventListener(
      "beforeunload",
      handleBeforeUnload
    );
  };
}, [
  started,
  sessionId,
  interviewCompleted,
]);

 

const handleStartInterview = async () => {
  setStarted(true);
  await startInterview();
};

const startInterview = async () => {
  try {
    setLoading(true);

    const res = await api.post("/interview/start");

    setSessionId(res.data.sessionId);

    setMessages([
      {
        role: "ai",
        text: res.data.question,
      },
    ]);
  } catch (error) {
    console.log(error);
    toast.error("Failed to start interview. Please try again.");

    setMessages([
      {
        role: "ai",
        text: "Failed to start interview.",
      },
    ]);
  } finally {
    setLoading(false);
  }
};

const handleSend = async () => {
  if (!input.trim() || !sessionId || loading) return;

  const answer = input;

  setMessages((prev) => [
    ...prev,
    {
      role: "user",
      text: answer,
    },
  ]);

  setInput("");

  try {
    setLoading(true);

    const res = await api.post("/interview/answer", {
      sessionId,
      answer,
    });

    if (res.data.completed) {
      setInterviewCompleted(true);

      navigate(
        `/interview/result/${sessionId}`
      );

      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text: `Feedback: ${res.data.feedback}`,
      },
      {
        role: "ai",
        text: res.data.nextQuestion,
      },
    ]);
  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || "Something went wrong. Please try again.");
    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text: "Something went wrong. Please try again.",
      },
    ]);
  } finally {
    setLoading(false);
  }
};

return (
  <div className="relative py-24 w-full h-full p-4">
    {!started ? (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div
          className="
            max-w-2xl
            w-full
            border-2
            border-purple-600
            rounded-2xl
            bg-purple-950/20
            backdrop-blur-sm
            p-8
            text-center
          "
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-purple-600 mb-6">
            AI Mock Interview
          </h1>

          <p className="text-slate-300 mb-4">
            Your interview will be generated based on your resume analysis.
          </p>

          <ul className="text-slate-300 text-left max-w-lg mx-auto mb-8 space-y-2">
            <li>• Questions will be tailored to your skills.</li>
            <li>• Answer each question honestly.</li>
            <li>• Feedback will be provided after every answer.</li>
            <li>• The interview will end automatically.</li>
          </ul>

          <button
            onClick={handleStartInterview}
            className="
              bg-purple-600
              hover:bg-purple-700
              text-white
              px-8
              py-3
              rounded-lg
              font-semibold
            "
          >
            Start Interview
          </button>
        </div>
      </div>
    ) : (
      <div className="flex flex-col w-full gap-3">
        <div
          className="
            text-purple-600
            text-center
            font-extrabold
            text-2xl
            sm:text-4xl
          "
        >
          AI Interview Preparation
        </div>

        <div
          className="
            flex
            flex-col
            gap-6
            border-2
            border-purple-600
            rounded-2xl
            mx-6
            md:mx-16
            lg:mx-24
            xl:mx-32
            py-8
            bg-purple-950/20
            backdrop-blur-sm
          "
        >
          <h2
            className="
              text-purple-600
              text-center
              font-bold
              text-xl
            "
          >
            Mock Interview
          </h2>

          <div
            className="
              flex
              flex-col
              gap-4
              p-4
              border-t
              border-purple-500/20
            "
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`${msg.role === "ai"
                    ? "text-purple-400"
                    : "text-slate-300"
                  } text-md sm:text-lg`}
              >
                <strong>
                  {msg.role === "ai"
                    ? "Interviewer: "
                    : "You: "}
                </strong>

                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="text-purple-400">
                <strong>Interviewer: </strong>
                Thinking...
              </div>
            )}
          </div>

          <div
            className="
              flex
              flex-col
              gap-4
              p-4
              border-t
              border-purple-500/20
            "
          >
            <input
              className="
                border
                border-purple-500
                rounded-md
                p-2
                w-full
                bg-transparent
              "
              type="text"
              value={input}
              disabled={loading}
              placeholder={
                loading
                  ? "Interviewer is thinking..."
                  : "Type your answer..."
              }
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSend();
                }
              }}
            />

            <button
              disabled={loading}
              className="
                bg-purple-600
                text-white
                py-2
                px-4
                rounded-md
                hover:bg-purple-700
                disabled:opacity-50
              "
              onClick={handleSend}
            >
              {loading ? "Thinking..." : "Send"}
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
};

export default AiInterview;