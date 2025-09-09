import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import useAuth from "../Hooks/useAuth";
import useAxios from "../Hooks/useAxios";

const MyQuotes = () => {
  const { user } = useAuth();
  const axiosSecure = useAxios();
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingQuote, setEditingQuote] = useState(null);
  const [editForm, setEditForm] = useState({
    text: "",
    source: "",
    sourceType: "",
    category: "",
    tags: "",
  });

  // Categories for editing
  const categories = [
    "Faith & Belief",
    "Character & Morals",
    "Patience & Perseverance",
    "Gratitude",
    "Knowledge & Wisdom",
    "Prayer & Worship",
    "Forgiveness",
    "Charity & Giving",
    "Family & Relationships",
    "Success & Achievement",
    "Peace & Tranquility",
    "Guidance & Direction",
    "Hope & Optimism",
    "Humility",
    "Justice & Fairness",
  ];

  // Source types for editing
  const sourceTypes = [
    "Quran",
    "Hadith",
    "Prophet Muhammad (PBUH)",
    "Sahaba (Companions)",
    "Islamic Scholar",
    "Other",
  ];

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
  }, [user, navigate]);

  // Fetch logged user's quotes only
  useEffect(() => {
    const fetchUserQuotes = async () => {
      if (!user?.uid) return;

      try {
        setLoading(true);
        setError(null);

        // Fetch quotes for the logged-in user only
        const response = await axiosSecure.get(`/quotes/user/${user.uid}`);
        setQuotes(response.data);
      } catch (err) {
        console.error("Error fetching user quotes:", err);
        setError("Failed to load your quotes. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    if (user?.uid) {
      fetchUserQuotes();
    }
  }, [user?.uid, axiosSecure]);

  // Handle edit quote
  const handleEditQuote = (quote) => {
    setEditingQuote(quote._id);
    setEditForm({
      text: quote.text,
      source: quote.source,
      sourceType: quote.sourceType,
      category: quote.category,
      tags: quote.tags ? quote.tags.join(", ") : "",
    });
  };

  // Handle save edit
  const handleSaveEdit = async () => {
    try {
      const updatedQuote = {
        ...editForm,
        tags: editForm.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag),
      };

      await axiosSecure.put(`/quotes/${editingQuote}`, updatedQuote);

      // Update local state
      setQuotes(
        quotes.map((quote) =>
          quote._id === editingQuote ? { ...quote, ...updatedQuote } : quote
        )
      );

      setEditingQuote(null);
      alert("Quote updated successfully!");
    } catch (error) {
      console.error("Error updating quote:", error);
      alert("Failed to update quote. Please try again.");
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingQuote(null);
    setEditForm({
      text: "",
      source: "",
      sourceType: "",
      category: "",
      tags: "",
    });
  };

  // Handle delete quote
  const handleDeleteQuote = async (quoteId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this quote? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      await axiosSecure.delete(`/quotes/${quoteId}`);

      // Remove from local state
      setQuotes(quotes.filter((quote) => quote._id !== quoteId));

      alert("Quote deleted successfully!");
    } catch (error) {
      console.error("Error deleting quote:", error);
      alert("Failed to delete quote. Please try again.");
    }
  };

  // Get status color for badges
  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-4">
              My Quotes
            </h1>
            <p className="text-gray-600 text-lg">Loading your quotes...</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg animate-pulse p-6 h-80"
              >
                <div className="h-4 bg-gray-300 rounded mb-3"></div>
                <div className="h-4 bg-gray-300 rounded mb-3"></div>
                <div className="h-4 bg-gray-300 rounded mb-6"></div>
                <div className="h-3 bg-gray-300 rounded w-24"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <span className="loading loading-spinner loading-lg text-primary"></span>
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
              Error Loading Quotes
            </h2>
            <p className="text-lg text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // No user (shouldn't reach here due to redirect)
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            My Quotes
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your personal collection of Islamic quotes 🌟
          </p>
          <p className="text-lg text-gray-500 mt-2">
            Welcome back, {user.displayName || user.email}!
          </p>

          {/* Stats */}
          <div className="flex justify-center mt-8">
            <div className="stats shadow">
              <div className="stat">
                <div className="stat-title">Your Quotes</div>
                <div className="stat-value text-primary">{quotes.length}</div>
                <div className="stat-desc">
                  {quotes.filter((q) => q.status === "approved").length}{" "}
                  Approved
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quotes Display */}
        {quotes.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-600 mb-2">
              No quotes yet
            </h3>
            <p className="text-gray-500 mb-6">
              You haven't submitted any quotes yet. Start sharing your wisdom!
            </p>
            <button
              onClick={() => navigate("/add-quote")}
              className="btn btn-primary btn-lg"
            >
              Add Your First Quote ✨
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {quotes.map((quote) => (
                <div key={quote._id}>
                  {editingQuote === quote._id ? (
                    // Edit Form
                    <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-200 h-auto">
                      <h3 className="text-lg font-bold mb-4 text-gray-800">
                        Edit Quote
                      </h3>

                      {/* Quote Text */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Quote Text
                        </label>
                        <textarea
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          rows="4"
                          value={editForm.text}
                          onChange={(e) =>
                            setEditForm({ ...editForm, text: e.target.value })
                          }
                        />
                      </div>

                      {/* Source */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Source
                        </label>
                        <input
                          type="text"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={editForm.source}
                          onChange={(e) =>
                            setEditForm({ ...editForm, source: e.target.value })
                          }
                        />
                      </div>

                      {/* Source Type */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Source Type
                        </label>
                        <select
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={editForm.sourceType}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              sourceType: e.target.value,
                            })
                          }
                        >
                          {sourceTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Category */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category
                        </label>
                        <select
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={editForm.category}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              category: e.target.value,
                            })
                          }
                        >
                          {categories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Tags */}
                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tags (comma separated)
                        </label>
                        <input
                          type="text"
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          value={editForm.tags}
                          onChange={(e) =>
                            setEditForm({ ...editForm, tags: e.target.value })
                          }
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <button
                          onClick={handleCancelEdit}
                          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSaveEdit}
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Quote Display
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden relative">
                      {/* Status Badge */}
                      <div className="absolute top-0 right-0 z-20">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold shadow-md ${getStatusColor(
                            quote.status
                          )}`}
                        >
                          {quote.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="p-6 relative">
                        {/* Decorative corner */}
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-bl-full opacity-50"></div>

                        {/* Action Buttons */}
                        <div className="absolute top-2 left-2 z-20 flex gap-2">
                          {/* Edit Button - Always show */}
                          <button
                            onClick={() => handleEditQuote(quote)}
                            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                            title="Edit quote"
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
                                strokeWidth="2"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>

                          {/* Delete Button - Hide for approved quotes */}
                          {quote.status !== "approved" && (
                            <button
                              onClick={() => handleDeleteQuote(quote._id)}
                              className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
                              title="Delete quote"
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
                                  strokeWidth="2"
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          )}
                        </div>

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

                          {/* Source Type */}
                          {quote.sourceType && (
                            <div className="mb-2">
                              <span className="bg-white/70 text-gray-600 px-2 py-1 rounded-lg text-xs font-medium">
                                📖 {quote.sourceType}
                              </span>
                            </div>
                          )}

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

                          {/* Quote Metadata */}
                          <div className="text-xs text-gray-500 mt-3 pt-2 border-t border-white/50">
                            <p>
                              📅 Submitted:{" "}
                              {new Date(quote.createdAt).toLocaleDateString()}
                            </p>
                            {quote.updatedAt &&
                              quote.updatedAt !== quote.createdAt && (
                                <p>
                                  🔄 Updated:{" "}
                                  {new Date(
                                    quote.updatedAt
                                  ).toLocaleDateString()}
                                </p>
                              )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Add New Quote Button */}
            <div className="text-center mt-12">
              <button
                onClick={() => navigate("/add-quote")}
                className="btn btn-primary btn-lg"
              >
                ➕ Add New Quote
              </button>
            </div>
          </>
        )}

        {/* Footer Message */}
        {quotes.length > 0 && (
          <div className="text-center mt-16 p-8 bg-white/50 backdrop-blur-sm rounded-2xl">
            <p className="text-xl text-gray-700 font-medium">
              Keep sharing the beautiful wisdom of Islam 🤲
            </p>
            <p className="text-gray-600 mt-2">
              Your quotes inspire others on their spiritual journey ✨
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyQuotes;
