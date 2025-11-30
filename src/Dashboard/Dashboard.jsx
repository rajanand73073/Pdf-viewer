
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Search } from "lucide-react";

export default function Dashboard() {
  const [pdfs, setPdfs] = useState([]);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("name-asc");

  const [popup, setPopup] = useState("");

  useEffect(() => {
    const pdfFiles = import.meta.glob("/public/pdfs/*.pdf");

    const fileList = Object.keys(pdfFiles).map((path) => ({
      name: path.split("/").pop(),
      url: path.replace("/public", ""),
    }));

    setPdfs(fileList);
  }, []);

  const sortPdfs = (files, type) => {
    if (type === "name-asc") {
      return [...files].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (type === "name-desc") {
      return [...files].sort((a, b) => b.name.localeCompare(a.name));
    }
    return files;
  };

  const filtered = sortPdfs(
    pdfs.filter((file) =>
      file.name.toLowerCase().includes(search.toLowerCase())
    ),
    sortType
  );

  const showPopup = (msg) => {
    setPopup(msg);
    setTimeout(() => setPopup(""), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      {/* Popup Bar */}
      {popup && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-xl shadow">
          {popup}
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-800 mb-6"
        >
          Project PDF Dashboard
        </motion.h1>

        <div className="flex items-center bg-white shadow p-3 rounded-xl mb-6 gap-3">
          <Search className="w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search PDFs..."
            className="flex-1 outline-none text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex justify-end mb-6">
          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white shadow border text-sm"
          >
            <option value="name-asc">Sort: Name (A → Z)</option>
            <option value="name-desc">Sort: Name (Z → A)</option>
          </select>
        </div>

        {/* PDF List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-sm">No PDFs found.</p>
          ) : (
            filtered.map((file, index) => (
              <motion.div
                key={file.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
                className="bg-white p-4 rounded-2xl shadow hover:shadow-lg border flex items-center justify-between"
              >
                {/* File Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{file.name}</p>
                    <p className="text-[11px] text-gray-500">PDF Document</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={file.url}
                    target="_blank"
                    className="text-blue-600 text-xs font-semibold hover:underline"
                  >
                    Open
                  </a>

                  <button
                    onClick={() => {
                      setPdfs((prev) =>
                        prev.filter((p) => p.name !== file.name)
                      );
                      showPopup(`${file.name} deleted`);
                    }}
                    className="text-red-500 text-xs font-semibold hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
