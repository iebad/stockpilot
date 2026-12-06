import { useState, useEffect } from "react";
import api from "../../services/api";

const OwnerProfile = () => {
  const [currentPicture, setCurrentPicture] = useState("");
  const [profilePicture, setProfilePicture] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get("/api/auth/me");
        setCurrentPicture(response.data.user.profilePicture || "");
      } catch (error) {
        console.error(error);
      }
    };

    loadProfile();
  }, []);

  const handleForm = async (e) => {
    e.preventDefault();

    if (!profilePicture) return;

    try {
      const formData = new FormData();
      formData.append("ProfilePicture", profilePicture);

      await api.put("/api/profile-picture", formData);

      // Update current picture after successful upload
      const response = await api.get("/api/auth/me");
      setCurrentPicture(response.data.user.profilePicture || "");

      setProfilePicture(null);

      alert("Profile picture updated successfully!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Profile Picture
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Update your profile photo.
        </p>
      </div>

      <form onSubmit={handleForm}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

          {/* Profile Picture Preview */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-gray-100 bg-teal-50">
            {currentPicture ? (
              <img 
                  src={`${api.defaults.baseURL}${currentPicture}`}
                  alt="Profile Picture"
                  className="h-full w-full object-cover"
                />
            ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-24 h-24 rounded-full bg-slate-200 text-[#066649] shrink-0"
                >
                  {/* Head */}
                  <circle cx="12" cy="9.5" r="4" />
                  {/* Shoulders */}
                  <path d="M4.5 21.5C4.5 17.634 7.85786 14.5 12 14.5C16.1421 14.5 19.5 17.634 19.5 21.5V24H4.5V21.5Z" />
                </svg>
            )}
          </div>

          {/* Upload */}
          <div className="flex-1">
            <label
              htmlFor="profilePicture"
              className="inline-flex cursor-pointer items-center rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              Choose Image
            </label>

            <input
              id="profilePicture"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                setProfilePicture(e.target.files[0] ?? null);
              }}
            />

            <p className="mt-2 text-sm text-gray-500">
              JPG, PNG or WEBP.
            </p>

            {profilePicture && (
              <p className="mt-2 truncate text-sm font-medium text-teal-600">
                {profilePicture.name}
              </p>
            )}
          </div>
        </div>

        {/* Save */}
        <div className="mt-6 flex justify-end border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={!profilePicture}
            className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default OwnerProfile;