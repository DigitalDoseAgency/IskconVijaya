import React, { useEffect, useState } from "react";
import axios from "axios";
import "./EventsCMS.css";

const EventsCMS = () => {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "", image: null });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/admin-login";
    }
  }, []);


  const fetchEvents = async () => {
    const { data } = await axios.get("http://localhost:5000/api/events");
    setEvents(data);
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("title", formData.title);
    form.append("description", formData.description);
    if (formData.image) form.append("image", formData.image);

    if (editingId) {
      await axios.put(`http://localhost:5000/api/events/${editingId}`, form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
    } else {
      await axios.post("http://localhost:5000/api/events/create", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
    }

    setFormData({ title: "", description: "", image: null });
    setEditingId(null);
    fetchEvents();
  };

  const handleEdit = (event) => {
    setFormData({ title: event.title, description: event.description, image: null });
    setEditingId(event._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/events/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    fetchEvents();
  };

  return (
    <div className="cms-container">
      <h2>Manage Events</h2>
      <form onSubmit={handleSubmit} className="event-form">
        <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" required />
        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" required />
        <input type="file" name="image" onChange={handleChange} accept="image/*" />
        <button type="submit">{editingId ? "Update" : "Add"} Event</button>
      </form>

      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event._id}>
            <img src={`http://localhost:5000${event.image}`} alt={event.title} />
            <h3>{event.title}</h3>
            <p>{event.description.substring(0, 100)}...</p>
            <div className="event-buttons">
              <button onClick={() => handleEdit(event)}>Edit</button>
              <button onClick={() => handleDelete(event._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsCMS;
