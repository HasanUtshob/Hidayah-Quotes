import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import useAuth from "../Hooks/useAuth";
import useAxios from "../Hooks/useAxios";
import toast, { Toaster } from "react-hot-toast";

const AddQuote = () => {
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const axiosSecure = useAxios();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Categories for the dropdown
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

  // Source types
  const sourceTypes = [
    "Quran",
    "Hadith",
    "Prophet Muhammad (PBUH)",
    "Sahaba (Companions)",
    "Islamic Scholar",
    "Other",
  ];

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    // Check if user is logged in
    if (!user) {
      toast.error("Please login to add a quote");
      navigate("/login");
      return;
    }

    setIsSubmitting(true);

    try {
      const quoteData = {
        text: data.quoteText.trim(),
        source: data.source.trim(),
        sourceType: data.sourceType,
        category: data.category,
        tags: data.tags
          ? data.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter((tag) => tag)
          : [],
        submittedBy: {
          uid: user.uid,
          name: user.displayName || "Anonymous",
          email: user.email,
        },
        createdAt: new Date().toISOString(),
        status: "pending", // For moderation
        likes: 0,
        shares: 0,
      };

      // Submit to backend
      await axiosSecure.post("/quotes", quoteData);

      toast.success(
        "Quote submitted successfully! It will be reviewed before publishing."
      );

      // Reset form
      reset();

      // Navigate to home page after a delay
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      console.error("Error submitting quote:", error);

      let errorMessage = "Failed to submit quote. Please try again.";

      if (error.response?.status === 401) {
        errorMessage = "Please login to submit a quote.";
        navigate("/login");
      } else if (error.response?.status === 400) {
        errorMessage = "Please check your input and try again.";
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Share an Islamic Quote
          </h1>
          <p className="text-lg text-gray-600">
            Help spread wisdom and guidance by sharing meaningful quotes from
            Islamic sources
          </p>
        </div>

        {/* Form Card */}
        <div className="card bg-white shadow-xl">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Quote Text */}
              <div>
                <label htmlFor="quoteText" className="label">
                  <span className="label-text text-lg font-semibold">
                    Quote Text *
                  </span>
                </label>
                <textarea
                  id="quoteText"
                  className={`textarea textarea-bordered w-full h-32 text-base ${
                    errors.quoteText ? "textarea-error" : ""
                  }`}
                  placeholder="Enter the Islamic quote here..."
                  {...register("quoteText", {
                    required: "Quote text is required",
                    minLength: {
                      value: 10,
                      message: "Quote must be at least 10 characters long",
                    },
                    maxLength: {
                      value: 1000,
                      message: "Quote must not exceed 1000 characters",
                    },
                  })}
                />
                {errors.quoteText && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.quoteText.message}
                    </span>
                  </label>
                )}
              </div>

              {/* Source */}
              <div>
                <label htmlFor="source" className="label">
                  <span className="label-text text-lg font-semibold">
                    Source *
                  </span>
                </label>
                <input
                  id="source"
                  type="text"
                  className={`input input-bordered w-full ${
                    errors.source ? "input-error" : ""
                  }`}
                  placeholder="e.g., Quran 2:255, Sahih Bukhari 1234, etc."
                  {...register("source", {
                    required: "Source is required",
                    minLength: {
                      value: 2,
                      message: "Source must be at least 2 characters",
                    },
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

              {/* Source Type */}
              <div>
                <label htmlFor="sourceType" className="label">
                  <span className="label-text text-lg font-semibold">
                    Source Type *
                  </span>
                </label>
                <select
                  id="sourceType"
                  className={`select select-bordered w-full ${
                    errors.sourceType ? "select-error" : ""
                  }`}
                  {...register("sourceType", {
                    required: "Please select a source type",
                  })}
                >
                  <option value="">Select source type</option>
                  {sourceTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.sourceType && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.sourceType.message}
                    </span>
                  </label>
                )}
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="label">
                  <span className="label-text text-lg font-semibold">
                    Category *
                  </span>
                </label>
                <select
                  id="category"
                  className={`select select-bordered w-full ${
                    errors.category ? "select-error" : ""
                  }`}
                  {...register("category", {
                    required: "Please select a category",
                  })}
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.category.message}
                    </span>
                  </label>
                )}
              </div>

              {/* Tags */}
              <div>
                <label htmlFor="tags" className="label">
                  <span className="label-text text-lg font-semibold">
                    Tags (Optional)
                  </span>
                </label>
                <input
                  id="tags"
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Enter tags separated by commas (e.g., faith, trust, guidance)"
                  {...register("tags")}
                />
                <label className="label">
                  <span className="label-text-alt text-gray-500">
                    Separate multiple tags with commas
                  </span>
                </label>
              </div>

              {/* Guidelines */}
              <div className="alert alert-info">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="stroke-current shrink-0 w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <div>
                  <h3 className="font-bold">Submission Guidelines:</h3>
                  <div className="text-sm mt-1">
                    <p>
                      • Ensure the quote is authentic and from a reliable
                      Islamic source
                    </p>
                    <p>
                      • Provide accurate source information for verification
                    </p>
                    <p>• All submissions will be reviewed before publication</p>
                    <p>• Inappropriate content will be rejected</p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className={`btn btn-primary w-full btn-lg ${
                    isSubmitting ? "loading" : ""
                  }`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Submitting Quote...
                    </>
                  ) : (
                    "Submit Quote"
                  )}
                </button>
              </div>

              {/* Cancel Button */}
              <div>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="btn btn-outline w-full"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">
            By submitting a quote, you agree that the content is authentic and
            you have the right to share it.
          </p>
        </div>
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

export default AddQuote;
