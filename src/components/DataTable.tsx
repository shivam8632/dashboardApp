"use client";
import { useEffect, useMemo, useState } from "react";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export default function DataTable() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [perPage] = useState(5);
  const [sortKey, setSortKey] = useState<"name" | "email" | "phone">("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    let items = data.filter(
      (u) =>
        u.name.toLowerCase().includes(q.toLowerCase()) ||
        u.email.toLowerCase().includes(q.toLowerCase()) ||
        u.phone.toLowerCase().includes(q.toLowerCase()) ||
        (u.company && u.company.name.toLowerCase().includes(q.toLowerCase()))
    );
    items.sort((a, b) => {
      const A = (a[sortKey] || "").toString().toLowerCase();
      const B = (b[sortKey] || "").toString().toLowerCase();
      if (A < B) return sortDir === "asc" ? -1 : 1;
      if (A > B) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return items;
  }, [data, q, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (key: "name" | "email" | "phone") => {
    if (sortKey === key) setSortDir((s) => (s === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <div className="bg-secondary shadow rounded border border-base p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="Search..."
          className="p-2 border rounded w-full md:w-1/3 text-base border border-base"
        />
        <div className="mt-2 md:mt-0 text-sm text-base">
          Showing {filtered.length} results
        </div>
      </div>
      <div className="overflow-x-auto max-w-[calc(100vw_-_66px)]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-base border-b">
              <th
                className="p-2 cursor-pointer text-base"
                onClick={() => toggleSort("name")}
              >
                Name
              </th>
              <th
                className="p-2 cursor-pointer text-base"
                onClick={() => toggleSort("email")}
              >
                Email
              </th>
              <th
                className="p-2 cursor-pointer text-base"
                onClick={() => toggleSort("phone")}
              >
                Phone
              </th>
              <th className="p-2 text-base">Company</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: perPage }).map((_, i) => (
                <tr key={i} className="border-b animate-pulse">
                  <td className="p-2">
                    <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                  </td>
                  <td className="p-2">
                    <div className="h-4 bg-gray-300 rounded w-4/5"></div>
                  </td>
                  <td className="p-2">
                    <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                  </td>
                  <td className="p-2">
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                  </td>
                </tr>
              ))
              : pageData.map((u) => (
                <tr
                  key={u.id}
                  className="border-b hover:bg-primary transition-colors"
                >
                  <td className="p-2">{u.name}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">{u.phone}</td>
                  <td className="p-2">{u.company?.name}</td>
                </tr>
              ))}
            {!loading && pageData.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No results
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && (
        <div className="flex items-center justify-between mt-4">
          <div className="flex space-x-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className={`px-3 py-1 border border-gray-600 rounded transition 
                          flex items-center justify-center 
                          ${page === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-500 hover:text-white"}`}
            >
              <ArrowBackIosIcon fontSize="small" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 px-3 py-1 border border-gray-600 rounded transition 
                            ${page === p
                    ? "bg-indigo-500 text-white font-semibold"
                    : "hover:bg-gray-200"}`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className={`w-10 px-3 py-1 border rounded transition 
                          flex items-center justify-center 
                          ${page === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-indigo-500 hover:text-white"}`}
            >
              <ArrowForwardIosIcon fontSize="small" />
            </button>
          </div>

          <div className="text-sm text-gray-600">
            Page {page} / {totalPages}
          </div>
        </div>
      )}
    </div>
  );
}
