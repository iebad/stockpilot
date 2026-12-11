import { useEffect, useState } from "react";
import api from "../../services/api";

const OwnerSettings = () => {
    const [threshold, setThreshold] = useState(10);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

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

    return (
        <div className="space-y-8">

            <div>
                <h1 className="text-2xl font-semibold text-gray-800">
                    Settings
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Manage your business preferences.
                </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 max-w-3xl">

                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-800">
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
                        <label className="block text-sm font-medium text-gray-700 mb-3">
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
                                    className={`rounded-xl border p-4 transition ${
                                        threshold === value
                                            ? "border-teal-500 bg-teal-50 text-teal-700"
                                            : "border-gray-200 hover:border-gray-300 text-gray-700"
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
                                className="px-6 py-3 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 disabled:opacity-50 transition"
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
        </div>
    );
};

export default OwnerSettings;