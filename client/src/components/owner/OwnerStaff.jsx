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
        <div className="space-y-6">

            {/* Staff Form */}
            <div className="bg-white dark:bg-zinc-950 rounded-4xl p-6">
                <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1] mb-5">
                    {editId ? "Update Staff" : "Add New Staff"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium dark:text-[#f1f1f1] text-[#050505] mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter staff name"
                            required
                            className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                        />
                    </div>

                    {!editId && (
                        <>
                            <div>
                                <label className="block text-sm font-medium dark:text-[#f1f1f1] text-[#050505] mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter email address"
                                    required
                                    className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium dark:text-[#f1f1f1] text-[#050505] mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create password"
                                    required
                                    className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-[#050505] dark:text-[#f1f1f1] mb-3">
                            Permissions
                        </label>

                        <div className="flex flex-col gap-2">
                            {["sales", "products", "analytics"].map((permission) => (
                                <label
                                    key={permission}
                                    className="flex items-center font-light gap-2 dark:hover:text-[#f1f1f190] hover:text-[#05050590] w-fit cursor-pointer text-lg dark:text-[#f1f1f1] text-[#050505] capitalize"
                                >
                                    <input
                                        type="checkbox"
                                        checked={permissions.includes(permission)}
                                        onChange={() => handlePermission(permission)}
                                        className="peer sr-only"
                                    />
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full dark:bg-black/50 bg-[#f1f1f1] text-transparent transition-all duration-200 group-hover:border-[#019c59] peer-checked:border-[#019c59] peer-checked:bg-[#019c59] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#22B879]/50">
                                      <svg
                                        viewBox="0 0 12 10"
                                        fill="none"
                                        className="h-2.5 w-2.5 stroke-current stroke-2"
                                      >
                                        <path d="M1 5.2L4.2 8.4L11 1.5" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    </span>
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
                            className="flex items-center gap-3 group cursor-pointer from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                        >
                            {editId ? "Update Staff" : "Create Staff"}
                        </button>

                        {editId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="border cursor-pointer border-gray-300 px-6 py-3 rounded-full text-[#050505] dark:text-[#f1f1f1]"
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                </form>
            </div>

            {/* Staff List */}
            <div className="bg-white dark:bg-zinc-950 rounded-4xl overflow-hidden">

                <div className="p-6">
                    <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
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
                            <thead className="bg-gray-50 dark:bg-black/50 text-sm text-gray-500">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Permissions</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y dark:divide-[#0f0f0f] divide-gray-100">
                                {staff.map((member) => (
                                    <tr key={member._id} className="dark:hover:bg-[#0505053f] hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-medium text-sm dark:text-[#f1f1f1] text-[#050505]">
                                            {member.name}
                                        </td>

                                        <td className="px-6 py-4 dark:text-[#f1f1f1] font-light text-[#050505]">
                                            {member.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {member.permissions.length > 0 ? (
                                                    member.permissions.map((permission, index) => (
                                                        <span
                                                            key={index}
                                                            className="px-3 py-2 text-xs font-medium rounded-full bg-[#019c59]/10 text-[#019c59] dark:bg-[#145C48]/20 dark:text-[#019c59] capitalize"
                                                        >
                                                            {permission}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-sm text-gray-500">
                                                        No permissions
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => {handleEdit(member), window.scrollTo({ top : 0, behavior : "smooth"})}}
                                                    className="bg-blue-600 text-sm cursor-pointer py-2 px-4 rounded-full text-white"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(member._id)}
                                                    className="bg-red-500 text-sm cursor-pointer py-2 px-4 rounded-full text-white"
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