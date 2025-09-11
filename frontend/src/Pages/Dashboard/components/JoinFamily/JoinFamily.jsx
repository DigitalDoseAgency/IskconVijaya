import React, { useContext, useState } from "react";
import style from "./joinFamily.module.css";
import { DashboardContext } from "../../../../context/DashboardContext";

const JoinFamily = () => {
  const { profile, family, addRelative, deleteRelative } =
    useContext(DashboardContext);

  const [showRelatives, setShowRelatives] = useState(false);

  const [newRelative, setNewRelative] = useState({
    name: "",
    relation: "",
    dob: "",
    type: "Birthday",
    address: "",
    pin: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRelative((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddRelative = () => {
    if (!newRelative.name || !newRelative.relation) return;
    addRelative(newRelative);
    setNewRelative({
      name: "",
      relation: "",
      dob: "",
      type: "Birthday",
      address: "",
      pin: "",
      phone: "",
    });
    setShowRelatives(true);
  };

  return (
    <div className={style.wrapper}>
      <h2 className={style.heading}>Join Family</h2>

      {/* Profile Fields */}
      <div className={style.grid}>
        <div className={style.field}>
          <label>Your Name</label>
          <input type="text" value={profile?.name || ""} readOnly />
        </div>
        <div className={style.field}>
          <label>Your Date of Birth</label>
          <input type="date" />
        </div>
        <div className={style.field}>
          <label>Your Contact Number</label>
          <input type="text" value={profile?.mobile || ""} readOnly />
        </div>
        <div className={style.field}>
          <label>Spouse Name</label>
          <input type="text" placeholder="Spouse Name" />
        </div>
        <div className={style.field}>
          <label>Spouse Date of Birth</label>
          <input type="date" />
        </div>
        <div className={style.field}>
          <label>Spouse Number</label>
          <input type="text" placeholder="Phone Number" />
        </div>
        <div className={style.field}>
          <label>Marriage Anniversary</label>
          <input type="date" />
        </div>
      </div>

      {/* Relatives Section */}
      {showRelatives && (
        <div className={style.relativesSection}>
          <h3 className={style.subheading}>Relatives</h3>

          {family.map((rel) => (
            <div key={rel.id} className={style.relativeCard}>
              <div className={style.relativeRow}>
                <input type="text" value={rel.name} readOnly />
                <input type="text" value={rel.relation} readOnly />
                <input type="date" value={rel.dob} readOnly />
                <input type="text" value={rel.type} readOnly />
              </div>
              <div className={style.relativeRow}>
                <input type="text" value={rel.address} readOnly />
                <input type="text" value={rel.pin} readOnly />
                <input type="text" value={rel.phone} readOnly />
                <button
                  className={style.deleteBtn}
                  onClick={() => deleteRelative(rel.id)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}

          {/* Add New Relative */}
          <div className={style.relativeCard}>
            <div className={style.relativeRow}>
              <input
                type="text"
                name="name"
                placeholder="Name of the relative"
                value={newRelative.name}
                onChange={handleChange}
              />
              <input
                type="text"
                name="relation"
                placeholder="Relation"
                value={newRelative.relation}
                onChange={handleChange}
              />
              <input
                type="date"
                name="dob"
                value={newRelative.dob}
                onChange={handleChange}
              />
              <select
                name="type"
                value={newRelative.type}
                onChange={handleChange}
              >
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
              </select>
            </div>
            <div className={style.relativeRow}>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={newRelative.address}
                onChange={handleChange}
              />
              <input
                type="text"
                name="pin"
                placeholder="PIN"
                value={newRelative.pin}
                onChange={handleChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Relative Phone Number"
                value={newRelative.phone}
                onChange={handleChange}
              />
              <button className={style.addBtn} onClick={handleAddRelative}>
                +
              </button>
            </div>
          </div>
        </div>
      )}

      {!showRelatives && (
        <button
          className={style.addRelativeBtn}
          onClick={() => setShowRelatives(true)}
        >
          ADD RELATIVE
        </button>
      )}

      <button className={style.submitBtn}>SUBMIT</button>
    </div>
  );
};

export default JoinFamily;
