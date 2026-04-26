export default function UnmatchedTable({
  data,
  pagination,
  loading,
  setPage,
}) {
  if (loading) return <p className="text-center">Loading...</p>;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        Unmatched Transactions
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border rounded-lg">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Txn ID</th>
              <th className="p-2">Reference</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Type</th>
              <th className="p-2">Status</th>
              <th className="p-2">Created At</th>
            </tr>
          </thead>

          <tbody>
            {data.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="p-2">{t.id}</td>
                <td className="p-2">{t.transaction_id}</td>
                <td className="p-2">{t.reference_id}</td>
                <td className="p-2">₹ {t.amount}</td>
                <td className="p-2 capitalize">{t.type}</td>
                <td className="p-2">{t.status}</td>
                <td className="p-2 text-sm text-gray-500">
                  {new Date(t.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between mt-4">
        <button
          disabled={pagination.page === 1}
          onClick={() => setPage(pagination.page - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          Page {pagination.page} / {pagination.totalPages}
        </span>

        <button
          disabled={pagination.page === pagination.totalPages}
          onClick={() => setPage(pagination.page + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}