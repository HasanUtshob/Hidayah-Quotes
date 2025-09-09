import React, { useState, useEffect } from "react";
import useAxios from "../Hooks/useAxios";
import useAuth from "../Hooks/useAuth";

const QuotesList = () => {
  const axiosSecure = useAxios();
  const { userData } = useAuth();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Handle delete quote
  const handleDelete = async (quoteId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this quote? This action cannot be undone."
      )
    ) {
      try {
        await axiosSecure.delete(`/quotes/${quoteId}`);
        // Remove the deleted quote from the state
        setQuotes(quotes.filter((quote) => quote._id !== quoteId));
        alert("Quote deleted successfully!");
      } catch (error) {
        console.error("Error deleting quote:", error);
        alert("Failed to delete quote. Please try again.");
      }
    }
  };

  // Fetch all quotes from database
  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch all approved quotes from the Quotes collection
        const response = await axiosSecure.get("/quotes");

        const quotesData = Array.isArray(response.data)
          ? response.data
          : response.data.quotes || [];

        setQuotes(quotesData);
      } catch (err) {
        console.error("Error fetching quotes:", err);
        setError("Failed to load quotes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchQuotes();
  }, [axiosSecure]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
              Islamic Quotes
            </h1>
            <p className="text-gray-600 text-lg">Loading inspiring quotes...</p>
          </div>

          <div className="text-center mt-8">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-gray-600">Loading quotes...</p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 p-6">
        <div className="max-w-2xl mx-auto text-center py-20">
          <div className="text-red-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Oops! Something went wrong
            </h2>
            <p className="text-lg text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-primary mt-4"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Islamic Quotes
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Beautiful wisdom from the Quran, Hadith, and Islamic scholars 🌙
          </p>

          {/* Stats */}
          <div className="flex justify-center mt-8">
            <div className="stats shadow">
              <div className="stat">
                <div className="stat-title">Total Quotes</div>
                <div className="stat-value text-primary">{quotes.length}</div>
                <div className="stat-desc">Inspiring Messages</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quotes Grid */}
        {quotes.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-500 mb-4">
              <svg
                className="w-16 h-16 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">
                No quotes available
              </h3>
              <p className="text-gray-500">
                Check back later for inspiring quotes!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {quotes.map((quote) => (
              <div
                key={quote._id}
                className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden h-80 flex flex-col"
              >
                <div className="p-6 relative">
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-100 to-blue-100 rounded-bl-full opacity-50"></div>

                  {/* Admin Actions - Only show if user is admin */}
                  {userData && userData.role === "admin" && (
                    <div className="absolute top-4 left-4 flex gap-2 z-20">
                      <button
                        onClick={() => handleDelete(quote._id)}
                        className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                        title="Delete Quote"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  )}

                  {/* Quote Text */}
                  <div className="relative z-10 mb-6">
                    <div className="text-6xl text-green-500 opacity-20 absolute -top-4 -left-2">
                      "
                    </div>
                    <p className="text-gray-800 leading-relaxed font-medium text-lg pl-8 pr-4 italic">
                      {quote.text}
                    </p>
                    <div className="text-6xl text-green-500 opacity-20 absolute -bottom-8 -right-2">
                      "
                    </div>
                  </div>

                  {/* Source Section */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-4 mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-green-700 font-bold text-sm">
                        — {quote.source}
                      </p>
                      {quote.category && (
                        <span className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                          {quote.category}
                        </span>
                      )}
                    </div>

                    {/* Tags */}
                    {quote.tags && quote.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {quote.tags.slice(0, 3).map((tag, index) => (
                          <span
                            key={index}
                            className="bg-white/70 text-gray-600 px-2 py-1 rounded-lg text-xs font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                        {quote.tags.length > 3 && (
                          <span className="bg-white/70 text-gray-600 px-2 py-1 rounded-lg text-xs font-medium">
                            +{quote.tags.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        {quotes.length > 0 && (
          <div className="text-center mt-16 p-8 bg-green-50 rounded-lg">
            <p className="text-xl text-green-700 font-medium">
              May these quotes bring peace and guidance to your heart 🤲
            </p>
            <p className="text-green-600 mt-2">
              Share the wisdom with others! ✨
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuotesList;
