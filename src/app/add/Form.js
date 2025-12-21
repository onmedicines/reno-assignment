"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("emailId", data.emailId);
      formData.append("contact", data.contact);
      formData.append("address", data.address);
      formData.append("city", data.city);
      formData.append("state", data.state);

      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }

      const response = await fetch("/api/schools", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add school");
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-400 rounded-2xl shadow-lg shadow-yellow-400/30 mb-4">
            <span className="text-2xl text-gray-900 font-bold">+</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Add New School
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Fill in the details to register a new school
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl shadow-gray-200 p-8 space-y-6 border border-gray-100"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                School Name
              </label>
              <input
                {...register("name", { required: true })}
                placeholder="Enter school name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                {...register("emailId", { required: true })}
                type="email"
                placeholder="school@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Contact Number
              </label>
              <input
                {...register("contact", { required: true })}
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                City
              </label>
              <input
                {...register("city", { required: true })}
                placeholder="City name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <input
              {...register("address", { required: true })}
              placeholder="Full street address"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none placeholder:text-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              State
            </label>
            <input
              {...register("state", { required: true })}
              placeholder="State/Province"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none placeholder:text-gray-400"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              School Image
            </label>
            <input
              {...register("image", { required: true })}
              type="file"
              accept="image/*"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:bg-white focus:border-sky-400 focus:ring-4 focus:ring-sky-500/10 transition-all duration-200 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-6 bg-sky-500 text-white font-semibold rounded-xl shadow-lg shadow-sky-500/30 hover:shadow-xl hover:bg-sky-600 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isLoading ? "Adding School..." : "Add School"}
          </button>
        </form>
      </div>
    </div>
  );
}
