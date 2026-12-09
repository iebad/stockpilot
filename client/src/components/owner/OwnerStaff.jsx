import { useEffect, useState } from "react";
import api from "../../services/api";

const OwnerStaff = () => {
    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [permissions, setPermissions] = useState([]);

    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");

    const getStaff = async () => {
        try {
            const response = await api.get("/api/staff");
            setStaff(response.data.staff);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getStaff();
    }, []);

    const handlePermission = (permission) => {
        if (permissions.includes(permission)) {
            setPermissions(permissions.filter(item => item !== permission));
        } else {
            setPermissions([...permissions, permission]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (editId) {
                await api.patch(`/api/staff/${editId}`, {
                    name,
                    permissions
                });
            } else {
                await api.post("/api/staff/create", {
                    name,
                    email,
                    password,
                    permissions
                });
            }

            setName("");
            setEmail("");
            setPassword("");
            setPermissions([]);
            setEditId(null);

            getStaff();

        } catch (error) {
            setError(error.response?.data?.Message || "Something went wrong");
        }
    };

    const handleEdit = (member) => {
        setEditId(member._id);
        setName(member.name);
        setEmail(member.email);
        setPermissions(member.permissions);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this staff member?")) {
            return;
        }

        try {
            await api.delete(`/api/staff/${id}`);
            getStaff();
        } catch (error) {
            console.log(error);
        }
    };

    const handleCancel = () => {
        setEditId(null);
        setName("");
        setEmail("");
        setPassword("");
        setPermissions([]);
        setError("");
    };

    return (
        <div className="space-y-8">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">
                    Staff Management
                </h1>
                <p className="text-gray-500 mt-1">
                    Manage your employees and their permissions.
                </p>
            </div>

            {/* Staff Form */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-5">
                    {editId ? "Update Staff" : "Add New Staff"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter staff name"
                            required
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                        />
                    </div>

                    {!editId && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter email address"
                                    required
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create password"
                                    required
                                    className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-green-700"
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Permissions
                        </label>

                        <div className="flex flex-wrap gap-4">
                            {["sales", "products", "analytics"].map((permission) => (
                                <label
                                    key={permission}
                                    className="flex items-center gap-2 text-sm text-gray-600 capitalize"
                                >
                                    <input
                                        type="checkbox"
                                        checked={permissions.includes(permission)}
                                        onChange={() => handlePermission(permission)}
                                        className="accent-green-700"
                                    />
                                    {permission}
                                </label>
                            ))}
                        </div>
                    </div>

                    {error && (
                        <p className="text-sm text-red-600">{error}</p>
                    )}

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="bg-green-800 text-white px-6 py-3 rounded-xl hover:bg-green-900"
                        >
                            {editId ? "Update Staff" : "Create Staff"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="border border-gray-300 px-6 py-3 rounded-xl text-gray-600"
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                </form>
            </div>

            {/* Staff List */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">
                        All Staff ({staff.length})
                    </h2>
                </div>

                {loading ? (
                    <p className="p-6 text-gray-500">Loading staff...</p>
                ) : staff.length === 0 ? (
                    <p className="p-6 text-gray-500">
                        No staff members found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-sm text-gray-500">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Permissions</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {staff.map((member) => (
                                    <tr key={member._id} className="border-t border-gray-100">
                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {member.name}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600">
                                            {member.email}
                                        </td>

                                        <td className="px-6 py-4 text-gray-600 capitalize">
                                            {member.permissions.join(", ") || "No permissions"}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleEdit(member)}
                                                    className="text-green-700 font-medium hover:text-green-900"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(member._id)}
                                                    className="text-red-600 font-medium hover:text-red-800"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

        </div>
    );
};

export default OwnerStaff;