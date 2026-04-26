import { useState } from "react";
import IncomingForm from "./components/IncomingForm";
import OutgoingForm from "./components/OutgoingForm";
import UnmatchedTable from "./components/UnmatchedTable";
import { useTransactions } from "./hooks/useTransactions";

function App() {
  const [page, setPage] = useState(1);
  const [view, setView] = useState("table"); 

  const { data, pagination, loading, refresh } =
    useTransactions(page);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-8xl mx-auto bg-white shadow rounded-lg p-6">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">Transaction Reconciliation</h1>

          <div className="space-x-2">
            <button
              onClick={() => setView("incoming")}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Add Incoming
            </button>

            <button
              onClick={() => setView("outgoing")}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              Add Outgoing
            </button>

            <button
              onClick={() => setView("table")}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              View Table
            </button>
          </div>
        </div>

        {view === "table" && (
          <UnmatchedTable
            data={data}
            pagination={pagination}
            loading={loading}
            setPage={setPage}
          />
        )}

        {view === "incoming" && (
          <IncomingForm
            refresh={() => {
              refresh();
              setView("table");
            }}
          />
        )}

        {view === "outgoing" && (
          <OutgoingForm
            refresh={() => {
              refresh();
              setView("table");
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;