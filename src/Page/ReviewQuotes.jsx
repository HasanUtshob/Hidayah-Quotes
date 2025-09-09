import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../Hooks/useAuth";
import useAxios from "../Hooks/useAxios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router";

const ReviewQuotes = () => {
  const { user } = useAuth();
  const axiosSecure = useAxios();
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingQuote, setEditingQuote] = useState(null);
  const [actionLoading, setActionLoading] = useState({});

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    fetchPendingQuotes();
  }, [user, navigate]);

  const fetchPendingQuotes = async () => {
    try {
      setLoading(true);
      const response = await axiosSecure.get("/quotes/pending");
      setQuotes(response.data);
    } catch (error) {
      console.error("Error fetching pending quotes:", error);
      toast.error("Failed to fetch pending quotes");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (quoteId) => {
    try {
      setActionLoading((prev) => ({ ...prev, [quoteId]: "approving" }));

      await axiosSecure.patch(`/quotes/${quoteId}/approve`);

      // Remove from pending list
      setQuotes((prev) => prev.filter((quote) => quote._id !== quoteId));
      toast.success("Quote approved successfully!");
    } catch (error) {
      console.error("Error approving quote:", error);
      toast.error("Failed to approve quote");
    } finally {
      setActionLoading((prev) => ({ ...prev, [quoteId]: null }));
    }
  };

  const handleReject = async (quoteId) => {
    if (
      !window.confirm(
        "Are you sure you want to reject and delete this quote? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      setActionLoading((prev) => ({ ...prev, [quoteId]: "rejecting" }));

      await axiosSecure.delete(`/quotes/${quoteId}`);

      // Remove from pending list
      setQuotes((prev) => prev.filter((quote) => quote._id !== quoteId));
      toast.success("Quote rejected and deleted successfully!");
    } catch (error) {
      console.error("Error rejecting quote:", error);
      toast.error("Failed to reject quote");
    } finally {
      setActionLoading((prev) => ({ ...prev, [quoteId]: null }));
    }
  };

  const handleEdit = (quote) => {
    setEditingQuote(quote._id);
    setValue("text", quote.text);
    setValue("source", quote.source);
    setValue("sourceType", quote.sourceType);
    setValue("category", quote.category);
    setValue("tags", quote.tags?.join(", ") || "");
  };

  const handleSaveEdit = async (data) => {
    try {
      setActionLoading((prev) => ({ ...prev, [editingQuote]: "saving" }));

      const updateData = {
        text: data.text,
        source: data.source,
        sourceType: data.sourceType,
        category: data.category,
        tags: data.tags
          ? data.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter((tag) => tag)
          : [],
      };

      await axiosSecure.put(`/quotes/${editingQuote}`, updateData);

      // Update the quote in the list
      setQuotes((prev) =>
        prev.map((quote) =>
          quote._id === editingQuote ? { ...quote, ...updateData } : quote
        )
      );

      setEditingQuote(null);
      reset();
      toast.success("Quote updated successfully!");
    } catch (error) {
      console.error("Error updating quote:", error);
      toast.error("Failed to update quote");
    } finally {
      setActionLoading((prev) => ({ ...prev, [editingQuote]: null }));
    }
  };

  const handleCancelEdit = () => {
    setEditingQuote(null);
    reset();
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg"></span>
          <p className="mt-4 text-lg">Loading pending quotes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Review Quotes</h1>
          <p className="mt-2 text-gray-600">
            Review and moderate pending quotes. Total pending: {quotes.length}
          </p>
        </div>

        {/* Quotes List */}
        {quotes.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 text-gray-400">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              No pending quotes
            </h3>
            <p className="mt-2 text-gray-500">All quotes have been reviewed!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {quotes.map((quote) => (
              <div
                key={quote._id}
                className="bg-white rounded-lg shadow-md p-6"
              >
                {editingQuote === quote._id ? (
                  /* Edit Form */
                  <form
                    onSubmit={handleSubmit(handleSaveEdit)}
                    className="space-y-4"
                  >
                    <div>
                      <label className="label">
                        <span className="label-text font-medium">
                          Quote Text *
                        </span>
                      </label>
                      <textarea
                        className={`textarea textarea-bordered w-full h-32 ${
                          errors.text ? "textarea-error" : ""
                        }`}
                        placeholder="Enter the quote text..."
                        {...register("text", {
                          required: "Quote text is required",
                        })}
                      />
                      {errors.text && (
                        <label className="label">
                          <span className="label-text-alt text-error">
                            {errors.text.message}
                          </span>
                        </label>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="label">
                          <span className="label-text font-medium">
                            Source *
                          </span>
                        </label>
                        <input
                          type="text"
                          className={`input input-bordered w-full ${
                            errors.source ? "input-error" : ""
                          }`}
                          placeholder="e.g., Sahih Bukhari, Quran 2:255"
                          {...register("source", {
                            required: "Source is required",
                          })}
                        />
                        {errors.source && (
                          <label className="label">
                            <span className="label-text-alt text-error">
                              {errors.source.message}
                            </span>
                          </label>
                        )}
                      </div>

                      <div>
                        <label className="label">
                          <span className="label-text font-medium">
                            Source Type *
                          </span>
                        </label>
                        <select
                          className={`select select-bordered w-full ${
                            errors.sourceType ? "select-error" : ""
                          }`}
                          {...register("sourceType", {
                            required: "Source type is required",
                          })}
                        >
                          <option value="">Select source type</option>
                          <option value="Quran">Quran</option>
                          <option value="Hadith">Hadith</option>
                          <option value="Scholar">Islamic Scholar</option>
                          <option value="Dua">Dua</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.sourceType && (
                          <label className="label">
                            <span className="label-text-alt text-error">
                              {errors.sourceType.message}
                            </span>
                          </label>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="label">
                          <span className="label-text font-medium">
                            Category *
                          </span>
                        </label>
                        <select
                          className={`select select-bordered w-full ${
                            errors.category ? "select-error" : ""
                          }`}
                          {...register("category", {
                            required: "Category is required",
                          })}
                        >
                          <option value="">Select category</option>
                          <option value="Faith">Faith</option>
                          <option value="Prayer">Prayer</option>
                          <option value="Charity">Charity</option>
                          <option value="Patience">Patience</option>
                          <option value="Gratitude">Gratitude</option>
                          <option value="Knowledge">Knowledge</option>
                          <option value="Family">Family</option>
                          <option value="Community">Community</option>
                          <option value="Forgiveness">Forgiveness</option>
                          <option value="Hope">Hope</option>
                        </select>
                        {errors.category && (
                          <label className="label">
                            <span className="label-text-alt text-error">
                              {errors.category.message}
                            </span>
                          </label>
                        )}
                      </div>

                      <div>
                        <label className="label">
                          <span className="label-text font-medium">
                            Tags (optional)
                          </span>
                        </label>
                        <input
                          type="text"
                          className="input input-bordered w-full"
                          placeholder="e.g., inspiration, peace, wisdom (comma-separated)"
                          {...register("tags")}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <button
                        type="submit"
                        className={`btn btn-primary ${
                          actionLoading[quote._id] === "saving" ? "loading" : ""
                        }`}
                        disabled={actionLoading[quote._id] === "saving"}
                      >
                        {actionLoading[quote._id] === "saving"
                          ? "Saving..."
                          : "Save Changes"}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="btn btn-outline"
                        disabled={actionLoading[quote._id] === "saving"}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  /* Quote Display */
                  <>
                    <div className="mb-4">
                      <blockquote className="text-lg italic text-gray-800 mb-3">
                        "{quote.text}"
                      </blockquote>
                      <div className="text-sm text-gray-600">
                        <p>
                          <strong>Source:</strong> {quote.source}
                        </p>
                        <p>
                          <strong>Type:</strong> {quote.sourceType}
                        </p>
                        <p>
                          <strong>Category:</strong> {quote.category}
                        </p>
                        {quote.tags && quote.tags.length > 0 && (
                          <div className="mt-2">
                            <strong>Tags:</strong>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {quote.tags.map((tag, index) => (
                                <span
                                  key={index}
                                  className="badge badge-outline badge-sm"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center mb-3">
                        <div className="text-sm text-gray-500">
                          <p>
                            <strong>Submitted by:</strong>{" "}
                            {quote.submittedBy?.name || "Unknown"}
                          </p>
                          <p>
                            <strong>Email:</strong>{" "}
                            {quote.submittedBy?.email || "Unknown"}
                          </p>
                          <p>
                            <strong>Date:</strong>{" "}
                            {new Date(quote.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="badge badge-warning">
                          Pending Review
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(quote)}
                          className="btn btn-sm btn-outline btn-info"
                          disabled={Object.values(actionLoading).some(
                            (loading) => loading
                          )}
                        >
                          <svg
                            className="w-4 h-4 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                          Edit
                        </button>

                        <button
                          onClick={() => handleApprove(quote._id)}
                          className={`btn btn-sm btn-success ${
                            actionLoading[quote._id] === "approving"
                              ? "loading"
                              : ""
                          }`}
                          disabled={Object.values(actionLoading).some(
                            (loading) => loading
                          )}
                        >
                          {actionLoading[quote._id] === "approving" ? (
                            "Approving..."
                          ) : (
                            <>
                              <svg
                                className="w-4 h-4 mr-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                              Approve
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => handleReject(quote._id)}
                          className={`btn btn-sm btn-error ${
                            actionLoading[quote._id] === "rejecting"
                              ? "loading"
                              : ""
                          }`}
                          disabled={Object.values(actionLoading).some(
                            (loading) => loading
                          )}
                        >
                          {actionLoading[quote._id] === "rejecting" ? (
                            "Rejecting..."
                          ) : (
                            <>
                              <svg
                                className="w-4 h-4 mr-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M6 18L18 6M6 6l12 12"
                                />
                              </svg>
                              Reject
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#363636",
            color: "#fff",
          },
          success: {
            duration: 3000,
            theme: {
              primary: "green",
              secondary: "black",
            },
          },
        }}
      />
    </div>
  );
};

export default ReviewQuotes;
