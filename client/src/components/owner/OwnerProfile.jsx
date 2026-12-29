import { useState, useEffect } from "react";
import api from "../../services/api";

const OwnerProfile = () => {
  const [currentPicture, setCurrentPicture] = useState("");
  const [profilePicture, setProfilePicture] = useState("");
  const [removeProfilePicture, setRemoveProfilePicture] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [changed, setChanged] = useState(false);
  const [pfpChanged, setPfpChanged] = useState(false);
  const [savingChanges, setSavingChanges] = useState(false);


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


// const handleRemove = async (e) => {
//   e.preventDefault();

//   try {

//   } catch (error) {
//     console.error(error.message);
//   }
// };



const handleForm = async (e) => {
  e.preventDefault();

  try {
    setSavingChanges(true);
    if (profilePicture) {
      const formData = new FormData();
      formData.append("ProfilePicture", profilePicture);
      await api.put("/api/profile-picture", formData);
      setProfilePicture(null);
    } else if (removeProfilePicture) {
      await api.put("/api/profile-picture", {
        profilePicture: "",
      });
      setRemoveProfilePicture(false);
      setPfpChanged(true);
    }


    await api.patch("/api/profile/update-info", {
      name,
      email,
    });

    const response = await api.get("/api/auth/me");
    setCurrentPicture(response.data.user.profilePicture || "");
    setChanged(false);

  } catch (error) {
    console.error(error);
  } finally {
    setSavingChanges(false);
  }
};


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
    <div className="space-y-6">
<div className="rounded-4xl bg-white dark:bg-zinc-950 p-6">
      <div className="mb-5">
        <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
          Update your profile
        </h2>
      </div>

      <form onSubmit={handleForm}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

          {/* Profile Picture Preview */}
          <div className="flex h-45 w-45 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-gray-100 bg-teal-50">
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
                  className="w-45 h-45 rounded-full bg-slate-200 text-[#019c59] shrink-0"
                >
                  {/* Head */}
                  <circle cx="12" cy="9.5" r="4" />
                  {/* Shoulders */}
                  <path d="M4.5 21.5C4.5 17.634 7.85786 14.5 12 14.5C16.1421 14.5 19.5 17.634 19.5 21.5V24H4.5V21.5Z" />
                </svg>
            )}
          </div>

          {/* Upload */}
          <div className="flex flex-col gap-2">
                <label
                  htmlFor="profilePicture"
                  className="flex w-fit items-center gap-3 group cursor-pointer from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                  >
                  Choose Image
                </label>
                <label
                  className="border w-fit cursor-pointer border-gray-300 px-6 py-3 rounded-full text-[#050505] dark:text-[#f1f1f1]"
                  onClick={() => {
                    setChanged(true);
                    setPfpChanged(true);
                    setRemoveProfilePicture(true);
                    setProfilePicture(null);
                  }}
                >
                  Remove Image
                </label>

            <input
              id="profilePicture"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                setProfilePicture(e.target.files[0] ?? null);
                setChanged(true);
              }}
            />

            <p className="mt-2 text-sm text-gray-500">
              JPG, PNG or WEBP.
            </p>
            {pfpChanged && (
              <p className="text-[#019c59]">Profile Picture Removed</p>
            )}

            {profilePicture && (
              <p className="mt-2 truncate text-sm font-medium text-[#019c59]">
                {profilePicture.name}
              </p>
            )}
          </div>
        </div>
        <div>
            <label className="mb-2 mt-5 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                Full Name
            </label>
            <input
                type="text"
                value={name}
                maxLength={16}
                onChange={(e) => {
                  setName(e.target.value.slice(0, 16))
                  setChanged(true)
                }}
                required
                className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
            />
        </div>

        <div>
            <label className="mb-2 mt-5 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                Login Email
            </label>
            <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setChanged(true)
                }}
                required
                className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
            />
        </div>

        <div className="flex justify-end pt-5">
            <button
                type="submit"
                disabled={!changed || !name || !email || savingChanges}
                className={`flex items-center gap-3 group cursor-pointer from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg disabled:opacity-50 disabled:cursor-default shadow-[#145C48]/20 ${savingChanges && "opacity-50 cursor-no-drop"}`}
            >
              {savingChanges ? "Saving..." : "Save Changes"}
            </button>
        </div>

      </form>
</div>
      
{/* Change Password */}
<div className="pt-6 rounded-4xl dark:bg-zinc-950 bg-white p-6">

    <div className="mb-5">
        <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
            Change Password
        </h2>
        <p className="mt-1 text-sm text-gray-500">
            Update your account password.
        </p>
    </div>

    <form onSubmit={handlePasswordChange} className="space-y-5">

        <div>
            <label className="mb-2 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                Current Password
            </label>
            <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
            />
        </div>

        <div>
            <label className="mb-2 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                New Password
            </label>
            <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
                className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
            />
            <p className="mt-1 text-xs text-gray-500">
                Password must be at least 8 characters.
            </p>
        </div>

        <div>
            <label className="mb-2 block text-sm font-medium text-[#050505] dark:text-[#f1f1f1]">
                Confirm New Password
            </label>
            <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
                className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
            />
        </div>
        {passwordChangedMessage ? (
          <div className="text-green-600 text-sm bg-green-100 rounded-full px-2 w-fit">{passwordChangedMessage}</div>
        ) : (
          ""
        )}

        <div className="flex justify-end pt-5">
            <button
                type="submit"
                disabled={passwordSaving}
                className="flex items-center gap-3 group cursor-pointer from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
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