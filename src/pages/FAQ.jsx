import React, { useEffect, useState } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

const FAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchFAQs = async () => {
    try {
      const res = await api.get("/faq");
      setFaqs(res.data.faqs || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
    // if(faqs.length === 0){
    //   setLoading(false);
    //   toast.error("No FAQs found. Please try again later.");

    // }
  };

  useEffect(() => {
    fetchFAQs();
  }, []);

  const handleUpvote = async (id) => {
    try {
      const res = await api.patch(`/faq/${id}/upvote`);

      setFaqs((prev) =>
        prev.map((faq) =>
          faq._id === id ? res.data.faq : faq
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const handleDownvote = async (id) => {
    try {
      const res = await api.patch(`/faq/${id}/downvote`);

      setFaqs((prev) =>
        prev.map((faq) =>
          faq._id === id ? res.data.faq : faq
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center">
        Loading FAQs...
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-purple-500">
          Interview FAQ
        </h1>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq._id}
              className="border border-purple-500/30 rounded-xl p-5 bg-purple-950/20"
            >
              <div
                className="cursor-pointer"
                onClick={() =>
                  setOpenId(
                    openId === faq._id
                      ? null
                      : faq._id
                  )
                }
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-lg">
                    {faq.question}
                  </h3>

                  <span className="text-purple-400">
                    {openId === faq._id
                      ? "−"
                      : "+"}
                  </span>
                </div>

                
              </div>

              {openId === faq._id && (
                <div className="mt-5 border-t border-purple-500/20 pt-4">
                  <p className="leading-7">
                    {faq.answer}
                  </p>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() =>
                        handleUpvote(faq._id)
                      }
                      className="px-3 py-1 rounded bg-green-600 hover:bg-green-700"
                    >
                      👍 {faq.upvotes}
                    </button>

                    <button
                      onClick={() =>
                        handleDownvote(faq._id)
                      }
                      className="px-3 py-1 rounded bg-red-600 hover:bg-red-700"
                    >
                      👎 {faq.downvotes}
                    </button>
                  </div>

                  {faq.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {faq.tags.map(
                        (tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 text-xs rounded bg-purple-600/20 border border-purple-500/30"
                          >
                            #{tag}
                          </span>
                        )
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;