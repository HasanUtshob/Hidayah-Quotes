import React, { useState, useEffect } from "react";
import useAxios from "../Hooks/useAxios";

const QuoteCard = ({ className = "", limit = null }) => {
  const axiosSecure = useAxios();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch quotes from database
  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch quotes with optional limit
        const url = limit ? `/quotes?limit=${limit}` : "/quotes";
        const response = await axiosSecure.get(url);

        // Handle both old format (array) and new format (object with quotes array)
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
  }, [axiosSecure, limit]);

  // Loading state
  if (loading) {
    return (
      <div className={`${className}`}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card bg-white shadow-xl animate-pulse">
              <div className="card-body">
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded mb-4"></div>
                <div className="divider"></div>
                <div className="flex justify-between items-center">
                  <div className="h-3 bg-gray-300 rounded w-20"></div>
                  <div className="h-6 bg-gray-300 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-gray-600">Loading quotes...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={`text-center py-12 ${className}`}>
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
          <p className="text-lg font-semibold">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-primary mt-4"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (quotes.length === 0) {
    return (
      <div className={`text-center py-12 ${className}`}>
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
          <p className="text-lg font-semibold">No quotes available</p>
          <p className="text-sm text-gray-600 mt-2">
            Be the first to share an inspiring quote!
          </p>
        </div>
      </div>
    );
  }

  // Quotes display
  return (
    <div className={`${className}`}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quotes.map((quote) => (
          <div
            key={quote._id}
            className="card bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300"
          >
            <div className="card-body">
              <div className="flex items-start mb-4">
                <div className="text-4xl text-green-600 mr-2">"</div>
                <p className="text-gray-700 leading-relaxed italic">
                  {quote.text}
                </p>
                <div className="text-4xl text-green-600 ml-2 self-end">"</div>
              </div>
              <div className="divider"></div>
              <div className="flex justify-between items-center">
                <p className="text-sm font-semibold text-green-600">
                  — {quote.source}
                </p>
                {quote.category && (
                  <div className="badge badge-outline">{quote.category}</div>
                )}
              </div>

              {/* Quote metadata */}
              <div className="mt-2 text-sm text-gray-500 text-center">
                {quote.tags && quote.tags.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-1 mt-2">
                    {quote.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="badge badge-sm badge-ghost">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Show total count */}
      <div className="text-center mt-8">
        <p className="text-gray-600">
          Showing {quotes.length} inspiring quote
          {quotes.length !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
};

export default QuoteCard;
