import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import useAuth from "../Hooks/useAuth";
import useAxios from "../Hooks/useAxios";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const Registration = () => {
  const { CreateUser, UpdateUserProfile, setLoading, loading } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();
  const axiosSecure = useAxios();

  // ImgBB API key
  const imgbbApiKey =
    import.meta.env.VITE_API_IMGBB || "35d533c9830c979166daa6d60911d270";

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file");
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      setSelectedImage(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload image to ImgBB
  const uploadImageToImgBB = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return response.data.data.url;
    } catch (error) {
      console.error("Error uploading image to ImgBB:", error);
      throw new Error("Failed to upload image");
    }
  };

  const onSubmit = async (data) => {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setLoading(true);

    const { name, email, password } = data;

    try {
      let photoURL = null;

      // Upload image to ImgBB if selected
      if (selectedImage) {
        setIsUploadingImage(true);
        try {
          photoURL = await uploadImageToImgBB(selectedImage);
          toast.success("Profile photo uploaded successfully!");
        } catch (uploadError) {
          console.error("Image upload error:", uploadError);
          toast.error(
            "Failed to upload profile photo. Continuing with registration..."
          );
          // Continue with registration even if image upload fails
        } finally {
          setIsUploadingImage(false);
        }
      }

      // Create user with Firebase Authentication
      const result = await CreateUser(email, password);

      // Update user profile with name and photo
      await UpdateUserProfile(name, photoURL);

      // Prepare user data for database
      const userData = {
        name: name,
        email: email,
        uid: result.user.uid,
        photoURL: photoURL,
        createdAt: new Date().toISOString(),
        role: "user",
        isActive: true,
        provider: "email",
      };

      // Send user data to database
      try {
        await axiosSecure.post("/users", userData);
        console.log("User data saved to database successfully");
      } catch (dbError) {
        console.error("Error saving user to database:", dbError);
        // Don't fail the registration if database save fails
        toast.error(
          "Account created but there was an issue saving your profile. Please contact support if you experience any issues."
        );
      }

      toast.success("Account created successfully! Welcome to HidayahQuotes!");

      // Navigate to home page after successful registration
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.error("Registration error:", error);

      // Handle specific Firebase errors
      let errorMessage = "Registration failed. Please try again.";

      if (error.code === "auth/email-already-in-use") {
        errorMessage =
          "This email is already registered. Please use a different email or try logging in.";
      } else if (error.code === "auth/weak-password") {
        errorMessage =
          "Password is too weak. Please choose a stronger password.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address. Please check your email.";
      } else if (error.code === "auth/network-request-failed") {
        errorMessage = "Network error. Please check your internet connection.";
      }

      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:text-primary-focus"
            >
              sign in to your existing account
            </Link>
          </p>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label htmlFor="name" className="label">
                  <span className="label-text">Full Name</span>
                </label>
                <input
                  id="name"
                  type="text"
                  className={`input input-bordered w-full ${
                    errors.name ? "input-error" : ""
                  }`}
                  placeholder="Enter your full name"
                  {...register("name", {
                    required: "Full name is required",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters",
                    },
                  })}
                />
                {errors.name && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.name.message}
                    </span>
                  </label>
                )}
              </div>

              {/* Profile Photo Upload */}
              <div>
                <label htmlFor="photo" className="label">
                  <span className="label-text">Profile Photo (Optional)</span>
                </label>
                <div className="flex flex-col items-center space-y-4">
                  {imagePreview && (
                    <div className="avatar">
                      <div className="w-24 h-24 rounded-full">
                        <img
                          src={imagePreview}
                          alt="Profile Preview"
                          className="rounded-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                  <input
                    id="photo"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="file-input file-input-bordered w-full"
                    disabled={isSubmitting || loading || isUploadingImage}
                  />
                  <div className="text-xs text-gray-500 text-center">
                    <p>Supported formats: JPG, PNG, GIF</p>
                    <p>Maximum size: 5MB</p>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="email" className="label">
                  <span className="label-text">Email address</span>
                </label>
                <input
                  id="email"
                  type="email"
                  className={`input input-bordered w-full ${
                    errors.email ? "input-error" : ""
                  }`}
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.email.message}
                    </span>
                  </label>
                )}
              </div>

              <div>
                <label htmlFor="password" className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  id="password"
                  type="password"
                  className={`input input-bordered w-full ${
                    errors.password ? "input-error" : ""
                  }`}
                  placeholder="Enter your password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters",
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                      message:
                        "Password must contain at least one uppercase letter, one lowercase letter, and one number",
                    },
                  })}
                />
                {errors.password && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.password.message}
                    </span>
                  </label>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="label">
                  <span className="label-text">Confirm Password</span>
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  className={`input input-bordered w-full ${
                    errors.confirmPassword ? "input-error" : ""
                  }`}
                  placeholder="Confirm your password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                />
                {errors.confirmPassword && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.confirmPassword.message}
                    </span>
                  </label>
                )}
              </div>

              <div className="form-control">
                <label className="label cursor-pointer justify-start">
                  <input
                    type="checkbox"
                    className={`checkbox checkbox-primary ${
                      errors.terms ? "checkbox-error" : ""
                    }`}
                    {...register("terms", {
                      required: "You must agree to the terms and conditions",
                    })}
                  />
                  <span className="label-text ml-2">
                    I agree to the{" "}
                    <a href="#" className="link link-primary">
                      Terms and Conditions
                    </a>{" "}
                    and{" "}
                    <a href="#" className="link link-primary">
                      Privacy Policy
                    </a>
                  </span>
                </label>
                {errors.terms && (
                  <label className="label">
                    <span className="label-text-alt text-error">
                      {errors.terms.message}
                    </span>
                  </label>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className={`btn btn-primary w-full ${
                    isSubmitting || loading || isUploadingImage ? "loading" : ""
                  }`}
                  disabled={isSubmitting || loading || isUploadingImage}
                >
                  {isUploadingImage ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Uploading Photo...
                    </>
                  ) : isSubmitting || loading ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Creating Account...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
              </div>
            </form>
          </div>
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

export default Registration;
