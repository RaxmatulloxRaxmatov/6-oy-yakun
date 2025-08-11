import React, { useState, useEffect } from "react";
import { FaSearch, FaUser, FaCog, FaEllipsisV } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Login } from "../pages";

const Navbar1 = ({ onMoreClick }) => {
  const navigate = useNavigate();

  return (
    <div className="pl-70 flex justify-between items-center px-6 py-3 bg-gradient-to-r from-[#0d1b3d] to-[#020617]">
      <div>
        <p className="text-xs text-gray-400">Pages / Tables</p>
        <h1 className="text-white font-bold text-sm">Tables</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-[#0f234a] rounded-full px-3 py-1">
          <FaSearch className="text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Type here..."
            className="bg-transparent outline-none text-sm text-gray-200 ml-2"
          />
        </div>
        <button onClick={onMoreClick} className="text-gray-300 text-sm hover:text-white">
          More
        </button>
        <button
          onClick={() => navigate("/login")}
          className="text-gray-300 text-sm hover:text-white"
        >
          Exit
        </button>
        <FaUser className="text-gray-400 cursor-pointer hover:text-white" />
        <FaCog className="text-gray-400 cursor-pointer hover:text-white" />
      </div>
    </div>
  );
};

const Modal = ({
  title,
  fields = [],
  onSave,
  onClose,
  dataList = [],
  onlyOk,
  formDataInit = {},
  onDeleteItem,
}) => {
  const [formData, setFormData] = useState(formDataInit || {});
  const [list, setList] = useState(dataList || []);

  // Sync local list when parent dataList changes
  useEffect(() => {
    setList(dataList || []);
  }, [dataList]);

  useEffect(() => {
    setFormData(formDataInit || {});
  }, [formDataInit]);

  const handleChange = (e, name) => setFormData({ ...formData, [name]: e.target.value });

  const handleDelete = (idx) => {
    // First update parent (if provided)
    if (onDeleteItem) onDeleteItem(idx);
    // Then update local list for immediate UI feedback
    setList((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-blue-950 rounded-lg shadow-lg w-[500px] p-6">
        <h2 className="text-lg font-bold mb-4">{title}</h2>

        {list && list.length > 0 && (
          <div className="mb-4 max-h-56 overflow-auto">
            {list.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0f234a] p-2 rounded mb-2 flex justify-between items-center"
              >
                <div>
                  <div className="font-semibold">{item.name}</div>
                  {item.email && <div className="text-sm text-gray-400">{item.email}</div>}
                </div>
                {onDeleteItem && (
                  <button
                    onClick={() => handleDelete(idx)}
                    className="px-2 py-1 bg-red-600 rounded hover:bg-red-700 text-white text-xs"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {!onlyOk &&
          (fields || []).map((f) => (
            <div key={f.name} className="mb-3">
              <label className="block text-sm mb-1">{f.label}</label>
              {f.type === "select" ? (
                <select
                  value={formData[f.name] || ""}
                  onChange={(e) => handleChange(e, f.name)}
                  className="border text-gray-500 rounded w-full px-3 py-2"
                >
                  <option value="">Select...</option>
                  {(f.options || []).map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={f.type}
                  value={formData[f.name] || ""}
                  onChange={(e) => handleChange(e, f.name)}
                  className="border rounded w-full px-3 py-2"
                />
              )}
            </div>
          ))}

        <div className="flex justify-end space-x-2">
          {onlyOk ? (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
            >
              OK
            </button>
          ) : (
            <>
              <button onClick={onClose} className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300">
                Cancel
              </button>
              <button
                onClick={() => onSave && onSave(formData)}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default function Tables() {
  const [authors, setAuthors] = useState([
    { name: "Esthera Jackson", email: "esthera@simmmple.com", role: "Manager", status: "Online", date: "14/06/21" },
    { name: "Alexa Liras", email: "alexa@simmmple.com", role: "Developer", status: "Offline", date: "14/06/21" },
  ]);

  const [projects, setProjects] = useState([
    { name: "Chakra Soft UI Version", budget: "$14,000", status: "Working", completion: 60, assigned: [] },
    { name: "Add Progress Track", budget: "$3,000", status: "Canceled", completion: 10, assigned: [] },
  ]);

  const [modal, setModal] = useState(null);

  const toggleStatus = (index) => {
    setTimeout(() => {
      setAuthors((prev) =>
        prev.map((a, i) => (i === index ? { ...a, status: a.status === "Online" ? "Offline" : "Online" } : a))
      );
    }, 1000);
  };

  const deleteAuthor = (index) => setAuthors((prev) => prev.filter((_, i) => i !== index));
  const deleteProject = (index) => setProjects((prev) => prev.filter((_, i) => i !== index));

  return (
    <div className="bg-gradient-to-b from-[#0d1b3d] to-[#020617] min-h-screen text-white">
      <Navbar />
      <Navbar1 onMoreClick={() => {}} />
      <div className="pl-70 p-6">
        {/* Authors Table */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Authors Table</h2>
            <button
              onClick={() =>
                setModal({
                  title: "Add Creator",
                  fields: [
                    { name: "name", label: "Name", type: "text" },
                    { name: "email", label: "Email", type: "email" },
                    { name: "role", label: "Role", type: "text" },
                    { name: "status", label: "Status", type: "select", options: ["Online", "Offline"] },
                  ],
                  onSave: (data) => {
                    setAuthors((prev) => [...prev, { ...data, date: new Date().toLocaleDateString() }]);
                    setModal(null);
                  },
                })
              }
              className="px-3 py-1 bg-green-600 rounded hover:bg-green-700"
            >
              Add Creator
            </button>
          </div>

          <table className="w-full text-left bg-[#0f234a] rounded-lg overflow-hidden">
            <thead className="bg-[#132c5a]">
              <tr>
                <th className="p-3">Author</th>
                <th className="p-3">Function</th>
                <th className="p-3">Status</th>
                <th className="p-3">Employed</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {authors.map((a, i) => (
                <tr key={i} className="border-b border-gray-700">
                  <td className="p-3">
                    {a.name}
                    <div className="text-sm text-gray-400">{a.email}</div>
                  </td>
                  <td className="p-3">{a.role}</td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleStatus(i)}
                      className={`px-3 py-1 rounded-full text-sm ${a.status === "Online" ? "bg-green-500" : "bg-red-500"}`}
                    >
                      {a.status}
                    </button>
                  </td>
                  <td className="p-3">{a.date}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() =>
                        setModal({
                          title: "Edit Creator",
                          fields: [
                            { name: "name", label: "Name", type: "text" },
                            { name: "email", label: "Email", type: "email" },
                            { name: "role", label: "Role", type: "text" },
                            { name: "status", label: "Status", type: "select", options: ["Online", "Offline"] },
                          ],
                          formDataInit: a,
                          onSave: (data) => {
                            setAuthors((prev) => prev.map((p, idx) => (idx === i ? { ...data, date: p.date } : p)));
                            setModal(null);
                          },
                        })
                      }
                      className="px-2 py-1 bg-yellow-500 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button onClick={() => deleteAuthor(i)} className="px-2 py-1 bg-red-600 rounded hover:bg-red-700">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Projects Table */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Projects</h2>
            <button
              onClick={() =>
                setModal({
                  title: "Add Project",
                  fields: [
                    { name: "name", label: "Name", type: "text" },
                    { name: "budget", label: "Budget", type: "text" },
                    { name: "status", label: "Status", type: "select", options: ["Working", "Canceled", "Done"] },
                    { name: "completion", label: "Completion (%)", type: "number" },
                  ],
                  onSave: (data) => {
                    setProjects((prev) => [...prev, { ...data, assigned: [] }]);
                    setModal(null);
                  },
                })
              }
              className="px-3 py-1 bg-green-600 rounded hover:bg-green-700"
            >
              Add Project
            </button>
          </div>

          <table className="w-full text-left bg-[#0f234a] rounded-lg overflow-hidden">
            <thead className="bg-[#132c5a]">
              <tr>
                <th className="p-3">Companies</th>
                <th className="p-3">Budget</th>
                <th className="p-3">Status</th>
                <th className="p-3">Completion</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr
                  key={i}
                  className="border-b border-gray-700 cursor-pointer hover:bg-[#1a2f5a]"
                  onClick={() =>
                    setModal({
                      title: "Assign to Person",
                      fields: [
                        { name: "assigned", label: "Select Person", type: "select", options: authors.map((a) => a.name) },
                      ],
                      onSave: (data) => {
                        const person = authors.find((a) => a.name === data.assigned);
                        if (person) {
                          setProjects((prev) =>
                            prev.map((proj, idx) => (idx === i ? { ...proj, assigned: [...proj.assigned, person] } : proj))
                          );
                        }
                        setModal(null);
                      },
                    })
                  }
                >
                  <td className="p-3">{p.name}</td>
                  <td className="p-3">{p.budget}</td>
                  <td className="p-3">{p.status}</td>
                  <td className="p-3">
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          p.completion === 100 ? "bg-green-500" : p.completion > 50 ? "bg-blue-500" : "bg-red-500"
                        }`}
                        style={{ width: `${p.completion}%` }}
                      />
                    </div>
                  </td>
                  <td className="p-3 space-x-2 flex items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setModal({
                          title: "Assigned People",
                          dataList: p.assigned,
                          onlyOk: true,
                          onDeleteItem: (personIndex) => {
                            // Update parent projects state (remove assigned person)
                            setProjects((prev) =>
                              prev.map((proj, idx) =>
                                idx === i ? { ...proj, assigned: proj.assigned.filter((_, pi) => pi !== personIndex) } : proj
                              )
                            );
                          },
                        });
                      }}
                      className="px-2 py-1 bg-gray-600 rounded hover:bg-gray-700"
                    >
                      <FaEllipsisV />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setModal({
                          title: "Edit Project",
                          fields: [
                            { name: "name", label: "Name", type: "text" },
                            { name: "budget", label: "Budget", type: "text" },
                            { name: "status", label: "Status", type: "select", options: ["Working", "Canceled", "Done"] },
                            { name: "completion", label: "Completion (%)", type: "number" },
                          ],
                          formDataInit: p,
                          onSave: (data) => {
                            setProjects((prev) => prev.map((proj, idx) => (idx === i ? { ...proj, ...data } : proj)));
                            setModal(null);
                          },
                        });
                      }}
                      className="px-2 py-1 bg-yellow-500 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteProject(i);
                      }}
                      className="px-2 py-1 bg-red-600 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {modal && (
          <Modal
            title={modal.title}
            fields={modal.fields || []}
            dataList={modal.dataList}
            onlyOk={modal.onlyOk}
            formDataInit={modal.formDataInit}
            onSave={modal.onSave}
            onClose={() => setModal(null)}
            onDeleteItem={modal.onDeleteItem}
          />
        )}
      </div>
    </div>
  );
}
