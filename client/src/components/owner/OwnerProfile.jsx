import { useState, useEffect } from "react";
import api from "../../services/api";

const OwnerProfile = () => {
  const [currentPicture, setCurrentPicture] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);

  const [passwordChangedMessage, setPasswordChangedMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get("/api/auth/me");
        setCurrentPicture(response.data.user.profilePicture || "");
        setName(response.data.user.name || "");
        setEmail(response.data.user.email || "");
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

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      setProfileSaving(true);
      const response = await api.patch("/api/profile/update-info",
        {
          name,
          email
        }
      );

      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.Message || "Failed to update profile");
    }
    finally {
      setProfileSaving(false);
    }
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordChangedMessage("");

    if(newPassword !== confirmPassword){
      return alert("New password doesn't match confirm password");
    }else if(newPassword == currentPassword){
      return alert("New password should be different from current password");
    }

    try {
      setPasswordSaving(true);
      const response  = await api.patch("/api/profile/change-password",{
        currentPassword,
        newPassword
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setPasswordChangedMessage("Password Changed");
    } catch (error) {
      alert(error.Message || "Failed to change password");
    }
    finally {
      setPasswordSaving(false);
    }
  }

  return (
    <div>
      {/* Header */}
<div className="mb-8">
    <h1 className="text-2xl font-bold text-gray-900">
        Profile
    </h1>
    <p className="mt-1 text-sm text-gray-500">
        Manage your personal information and profile photo.
    </p>
</div>
<div className="rounded-2xl border border-gray-200 bg-white p-6">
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
                  src={currentPicture}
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
      
      {/* Personal Information */}
<div className="mt-8 border-t pt-6 rounded-2xl border border-gray-200 bg-white p-6">

    <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
            Personal Information
        </h2>
        <p className="mt-1 text-sm text-gray-500">
            Update your name and login email.
        </p>
    </div>

    <form onSubmit={handleProfileUpdate} className="space-y-5">

        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
            </label>
            <input
                type="text"
                value={name}
                maxLength={16}
                onChange={(e) => setName(e.target.value.slice(0, 16))}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
            />
        </div>

        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Login Email
            </label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
            />
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-5">
            <button
                type="submit"
                disabled={profileSaving}
                className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
                {profileSaving ? "Saving..." : "Save Changes"}
            </button>
        </div>

    </form>
</div>
{/* Change Password */}
<div className="mt-8 border-t pt-6 rounded-2xl border border-gray-200 bg-white p-6">

    <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
            Change Password
        </h2>
        <p className="mt-1 text-sm text-gray-500">
            Update your account password.
        </p>
    </div>

    <form onSubmit={handlePasswordChange} className="space-y-5">

        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Current Password
            </label>
            <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
            />
        </div>

        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                New Password
            </label>
            <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
            />
            <p className="mt-1 text-xs text-gray-500">
                Password must be at least 8 characters.
            </p>
        </div>

        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Confirm New Password
            </label>
            <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
            />
        </div>
        {passwordChangedMessage ? (
          <div className="text-green-600 text-sm bg-green-100 rounded-full px-2 w-fit">{passwordChangedMessage}</div>
        ) : (
          ""
        )}

        <div className="flex justify-end border-t border-gray-100 pt-5">
            <button
                type="submit"
                disabled={passwordSaving}
                className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 disabled:opacity-50"
            >
                {passwordSaving ? "Updating..." : "Update Password"}
            </button>
        </div>

    </form>
</div>
    </div>
  );
};

export default OwnerProfile;