import { useEffect, useState } from "react";
import { getUnmatched } from "../services/api";

export const useTransactions = (page) => {
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getUnmatched(page, 5);
        console.log("res",res)
      setData(res.data);
      setPagination(res.pagination);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  return { data, pagination, loading, refresh: fetchData };
};