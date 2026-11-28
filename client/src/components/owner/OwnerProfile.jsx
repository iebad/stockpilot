import { useState } from "react";
import api from "../../services/api";

const OwnerProfile = () => {

    const [profilePicture, setProfilePicture] = useState(null);

    const handleForm = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("ProfilePicture", profilePicture)

        await api.put("/api/profile-picture", formData);
    }

  return (
    <>
    <form onSubmit={handleForm} method="PUT" name="ProfilePicture">
        <input type="file"
        onChange={(e) => {
            setProfilePicture(e.target.files[0] ?? null);
        }} />
        <button type="submit">Confirm Changes</button>
    </form>
    </>
  )
}

export default OwnerProfile