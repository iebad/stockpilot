import { useEffect, useState } from "react";
import api from "../../services/api";

const OwnerSettings = () => {
    const [threshold, setThreshold] = useState(10);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [businessName, setBusinessName] = useState("");
    const [businessEmail, setBusinessEmail] = useState("");
    const [businessPhone, setBusinessPhone] = useState("");
    const [businessAddress, setBusinessAddress] = useState("");
    
    const [businessLoading, setBusinessLoading] = useState(true);
    const [businessSaving, setBusinessSaving] = useState(false);
    const [businessMessage, setBusinessMessage] = useState("");
    const [businessError, setBusinessError] = useState("");

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.get("/api/settings/inventory");
                setThreshold(response.data.lowStockThreshold);
            } catch (error) {
                setError(error.response?.data?.message || "Failed to load settings");
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        setMessage("");
        setError("");

        try {
            const response = await api.patch("/api/settings/inventory", {
                lowStockThreshold: threshold
            });

            setMessage(response.data.message);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to update settings");
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
    const fetchBusiness = async () => {
        try {
            const response = await api.get("/api/settings/business");

            setBusinessName(response.data.business.businessName || "");
            setBusinessEmail(response.data.business.businessEmail || "");
            setBusinessPhone(response.data.business.businessPhone || "");
            setBusinessAddress(response.data.business.businessAddress || "");

        } catch (error) {
            setBusinessError(error.response?.data?.Message || "Failed to load business information");
        } finally {
            setBusinessLoading(false);
        }
    };

    fetchBusiness();
}, []);

const handleBusinessSave = async () => {
    setBusinessSaving(true);
    setBusinessMessage("");
    setBusinessError("");

    try {
        const response = await api.patch("/api/settings/business", {
            businessName,
            businessEmail,
            businessPhone,
            businessAddress
        });

        setBusinessMessage(response.data.Message);

    } catch (error) {
        setBusinessError(
            error.response?.data?.Message || "Failed to update business information"
        );
    } finally {
        setBusinessSaving(false);
    }
};

    return (
        <div className="space-y-8">

            <div className="bg-white dark:bg-zinc-950 rounded-4xl p-6 max-w-3xl">

                <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
                        Inventory Settings
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Configure when products should be marked as low stock.
                    </p>
                </div>

                {loading ? (
                    <p className="text-sm text-gray-500">
                        Loading settings...
                    </p>
                ) : (
                    <>
                        <label className="block text-sm font-medium text-[#050505] dark:text-[#f1f1f1] mb-3">
                            Low Stock Threshold
                        </label>

                        <div className="grid grid-cols-3 gap-4">
                            {[5, 10, 20].map((value) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => {
                                        setThreshold(value);
                                        setMessage("");
                                    }}
                                    className={`rounded-4xl p-4 transition ${
                                        threshold === value
                                            ? "bg-[#019c5930] text-[#019c59]"
                                            : "hover:border-gray-300 text-gray-500"
                                    }`}
                                >
                                    <p className="text-2xl font-semibold">
                                        {value}
                                    </p>
                                    <p className="text-xs mt-1">
                                        Units
                                    </p>
                                </button>
                            ))}
                        </div>

                        <p className="text-sm text-gray-500 mt-4">
                            Products with quantity at or below {threshold} will
                            be marked as Low Stock. Zero quantity means Out of Stock.
                        </p>

                        <div className="mt-6">
                            <button
                                onClick={handleSave}
                                disabled={saving || threshold === null}
                                className="flex items-center gap-3 cursor-pointer group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </>
                )}

                {message && (
                    <p className="text-sm text-green-600 mt-4">
                        {message}
                    </p>
                )}

                {error && (
                    <p className="text-sm text-red-600 mt-4">
                        {error}
                    </p>
                )}

            </div>
            <div className="bg-white dark:bg-zinc-950 rounded-4xl p-6 max-w-3xl">

    <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#050505] dark:text-[#f1f1f1]">
            Business Profile
        </h2>
        <p className="text-sm text-gray-500 mt-1">
            Manage your business information.
        </p>
    </div>

    {businessLoading ? (
        <p className="text-sm text-[#050505] dark:text-[#f1f1f1]">
            Loading business information...
        </p>
    ) : (
        <div className="space-y-5">

            <div>
                <label className="block text-sm font-medium text-[#050505] dark:text-[#f1f1f1] mb-2">
                    Business Name
                </label>
                <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter business name"
                    className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-[#050505] dark:text-[#f1f1f1] mb-2">
                    Business Email
                </label>
                <input
                    type="email"
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="Enter business email"
                    className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-[#050505] dark:text-[#f1f1f1] mb-2">
                    Business Phone
                </label>
                <input
                    type="tel"
                    value={businessPhone}
                    onChange={(e) => setBusinessPhone(e.target.value)}
                    placeholder="Enter business phone"
                    className="w-full px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-full text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-[#050505] dark:text-[#f1f1f1] mb-2">
                    Business Address
                </label>
                <textarea
                    value={businessAddress}
                    onChange={(e) => setBusinessAddress(e.target.value)}
                    placeholder="Enter business address"
                    rows="3"
                    className="w-full resize-none px-4 py-3 border dark:text-[#f1f1f1] dark:border-[#363636] border-gray-300 rounded-4xl text-sm outline-none focus:border-[#019c59] focus:ring-2 focus:ring-[#019c5931] transition"
                />
            </div>

            <button
                onClick={handleBusinessSave}
                disabled={businessSaving}
                className="flex items-center gap-3 cursor-pointer group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
            >
                {businessSaving ? "Saving..." : "Save Changes"}
            </button>

            {businessMessage && (
                <p className="text-sm text-green-600">
                    {businessMessage}
                </p>
            )}

            {businessError && (
                <p className="text-sm text-red-600">
                    {businessError}
                </p>
            )}

        </div>
    )}

</div>
        </div>
    );
};

export default OwnerSettings;