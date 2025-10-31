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
    const { data } = await axios.get("http://localhost:5000/api/events");
    setEvents(data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
  };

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
    await axios.delete(`http://localhost:5000/api/events/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    fetchEvents();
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
      </aside>

      {/* Main Section */}
      <div className="cms-main">
        <header className="cms-topbar">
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

                <h3>Full Description (Markdown Supported)</h3>
                <div className="markdown-editor">
                  <textarea
                    placeholder="Use Markdown — e.g. # Heading, **bold**, - list"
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
                      {formData.fullDescription || "*Live preview will appear here...*"}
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
                    <div className="event-buttons">
                      <button onClick={() => handleEdit(event)}>Edit</button>
                      <button onClick={() => handleDelete(event._id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventsCMS;
