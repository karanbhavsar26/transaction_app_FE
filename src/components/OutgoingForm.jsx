import { useState } from "react";
import { createOutgoing } from "../services/api";

export default function OutgoingForm({ refresh }) {
  const [form, setForm] = useState({
    transaction_id: "",
    amount: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!form.transaction_id.trim()) {
      newErrors.transaction_id = "Transaction ID is required";
    }

    if (!form.amount) {
      newErrors.amount = "Amount is required";
    } else if (Number(form.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setLoading(true);

      await createOutgoing({
        ...form,
        amount: Number(form.amount),
      });

      alert("Outgoing transaction added");

      setForm({ transaction_id: "", amount: "" });

      refresh();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md m-auto">
      <h2 className="text-lg font-semibold">Add Outgoing</h2>

      <div>
        <input
          placeholder="Transaction ID"
          value={form.transaction_id}
          onChange={(e) =>
            setForm({ ...form, transaction_id: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
        {errors.transaction_id && (
          <p className="text-red-500 text-sm">{errors.transaction_id}</p>
        )}
      </div>

      <div>
        <input
          placeholder="Amount"
          type="number"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
        {errors.amount && (
          <p className="text-red-500 text-sm">{errors.amount}</p>
        )}
      </div>

      <button
        disabled={loading}
        className="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}