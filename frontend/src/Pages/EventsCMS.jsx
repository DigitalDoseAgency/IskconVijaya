import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./EventsCMS.css";
import rehypeRaw from "rehype-raw";

const EventsCMS = () => {
  const [events, setEvents] = useState([]);
  const [activeTab, setActiveTab] = useState("addEvent");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    image: null,
  });

  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:5000/api/events", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents(data);
    } catch (error) {
      if(error.response?.status === 401 || error.status === 401){ 
        alert("Unauthorized! Please log in again.");
        handleLogout();
      }
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);
     
const [admins, setAdmins] = useState([]);


  const fetchAdmins = async () => {
  try {
    const token = localStorage.getItem("token");
    const { data } = await axios.get("http://localhost:5000/api/auth/all", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setAdmins(data);
  } catch (error) {
    if(error.response?.status === 401 || error.status === 401){ 
      alert("Unauthorized! Please log in again.");
      handleLogout();
    }
  }
};

useEffect(() => {
  fetchAdmins();
}, []);

const [currentAdmin, setCurrentAdmin] = useState(null);

useEffect(() => {
  const fetchAdmin = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:5000/api/auth/verify-token", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCurrentAdmin(data);
    } catch (error) {
      console.error("Error verifying admin:", error);
    }
  };
  fetchAdmin();
}, []);


const handleDeleteAdmin = async (id) => {
  if (!window.confirm("Are you sure you want to delete this admin?")) return;

  try {
    const token = localStorage.getItem("token");
    await axios.delete(`http://localhost:5000/api/auth/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setAdmins(admins.filter((admin) => admin._id !== id));
  } catch (error) {
    if(error.response?.status === 401 || error.status === 401){
      alert("Unauthorized! Please log in again.");
      handleLogout();
    }


  }
};



  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData();
    form.append("title", formData.title);
    form.append("shortDescription", formData.shortDescription);
    form.append("fullDescription", formData.fullDescription);
    if (formData.image) form.append("image", formData.image);

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    };

    if (editingId) {
      await axios.put(
        `http://localhost:5000/api/events/${editingId}`,
        form,
        config
      );
    } else {
      await axios.post(
        "http://localhost:5000/api/events/create",
        form,
        config
      );
    }

    setFormData({
      title: "",
      shortDescription: "",
      fullDescription: "",
      image: null,
    });
    setEditingId(null);
    fetchEvents();
    } catch (error) {
      if(error.response?.status === 401 || error.status === 401){
        alert("Unauthorized! Please log in again.");
        handleLogout();
      }
    
  }
}

  const handleEdit = (event) => {
    setFormData({
      title: event.title,
      shortDescription: event.shortDescription,
      fullDescription: event.fullDescription,
      image: null,

      
    });
    setEditingId(event._id);
    setActiveTab("addEvent");
  };

  const handleDelete = async (id) => {

    try {
        await axios.delete(`http://localhost:5000/api/events/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    fetchEvents();
    } catch (error) {
      if(error.response?.status === 401 || error.status === 401){ 
        alert("Unauthorized! Please log in again.");
        handleLogout();
      }
      
    }
  
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin-login";
  };

  const handleCreateAdmin = () => {
    window.location.href = "/create-admin";
  };

  return (
    <div className="cms-dashboard">
      {/* Sidebar */}
      <aside className="cms-sidebar">
        <h2>Admin Panel</h2>
        <button
          className={activeTab === "addEvent" ? "active" : ""}
          onClick={() => setActiveTab("addEvent")}
        >
          ➕ Add Event
        </button>
        <button
          className={activeTab === "history" ? "active" : ""}
          onClick={() => setActiveTab("history")}
        >
          📜 Event History
        </button>
        <button
          className={activeTab === "admins" ? "active" : ""}
          onClick={() => setActiveTab("admins")}
        >
          👤 Admins
        </button>


      </aside>

   


      {/* Main Section */}
      <div className="cms-main">
        <header className="cms-topbar">
          {currentAdmin && (
            <div className="current-admin-banner">
              <p>
                👋 Logged in as <strong>{currentAdmin.username}</strong>
                
              </p>
            </div>
          )}

          <div className="topbar-right">
            <button onClick={handleCreateAdmin}>Create Admin</button>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>

        <div className="cms-content">
          {activeTab === "addEvent" && (
            <div className="form-section">
              <h2>{editingId ? "Edit Event" : "Add New Event"}</h2>
              <form onSubmit={handleSubmit} className="event-form">
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Title"
                  required
                />

                <textarea
                  name="shortDescription"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  placeholder="Short Description"
                  required
                />

                
                <div className="markdown-editor">
                  <textarea
                    placeholder=" Full Description 
                    Use Markdown — e.g. # Heading, **bold**, - list"
                    value={formData.fullDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        fullDescription: e.target.value,
                      })
                    }
                    rows="12"
                    className="markdown-input"
                  />
                  <div className="markdown-preview">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
                      {formData.fullDescription || "*Live preview...*"}
                    </ReactMarkdown>
                  </div>
                </div>

                <input
                  type="file"
                  name="image"
                  onChange={handleChange}
                  accept="image/*"
                />
                <button type="submit">
                  {editingId ? "Update Event" : "Add Event"}
                </button>
              </form>
            </div>
          )}

          {activeTab === "history" && (
            <div className="event-history">
              <h2>Uploaded Events</h2>
              <div className="event-grid">
                {events.map((event) => (
                  <div className="event-card" key={event._id}>
                    <img src={event.image} alt={event.title} />
                    <h3>{event.title}</h3>
                    <p>{event.shortDescription}</p>

                    {/* New Info Section */}
                    <div className="event-meta">
                      <p><strong>Created By:</strong> {event.createdBy || "Unknown"}</p>
                      <p><strong>Created At:</strong> {new Date(event.createdAt).toLocaleString()}</p>
                    </div>

                    <div className="event-buttons">
                      <button onClick={() => handleEdit(event)}>Edit</button>
                      <button onClick={() => handleDelete(event._id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          
          {activeTab === "admins" && (
            <div className="admin-tab">
              <h2>All Admins</h2>
              <div className="admin-list-container">
                {admins.length === 0 ? (
                  <p>No admins found.</p>
                ) : (
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Username</th>
                        <th>Created By</th>
                        <th>Created On</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {admins.map((admin) => (
                        <tr key={admin._id}>
                          <td>{admin.username}</td>
                          <td>{admin.createdBy || "N/A"}</td>
                          <td>{new Date(admin.createdAt).toLocaleString()}</td>
                          <td>
                            <button
                              className="delete-admin-btn"
                              onClick={() => handleDeleteAdmin(admin._id)}
                            >
                              ❌
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}



        </div>
      </div>
    </div>
  );
};

export default EventsCMS;

