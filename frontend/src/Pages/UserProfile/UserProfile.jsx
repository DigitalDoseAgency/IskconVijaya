import React, { useContext, useState, useEffect } from "react";
import { DashboardContext } from "../../context/DashboardContext";
import style from "./userProfile.module.css";

const UserProfile = () => {
  const { profile, updateProfile } = useContext(DashboardContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    pan: "",
    street: "",
    area: "",
    address: "",
    pin: "",
    state: "",
    city: ""
  });

  // Load profile data into form when available
  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || "",
        email: profile.email || "",
        mobile: profile.mobile || "",
        pan: profile.pan || "",
        street: profile.street || "",
        area: profile.area || "",
        address: profile.address || "",
        pin: profile.pin || "",
        state: profile.state || "",
        city: profile.city || ""
      });
    }
  }, [profile]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData); // Calls context function
    alert("Profile updated successfully!");
  };

  return (
    <div className={style.container}>
      <h2 className={style.title}>Update Profile</h2>
      <form onSubmit={handleSubmit} className={style.form}>
        <div className={style.row}>
          <div>
            <label>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div>
            <label>Mobile Number</label>
            <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} />
          </div>
        </div>

        <div className={style.row}>
          <div>
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
          </div>
          <div>
            <label>PAN</label>
            <input type="text" name="pan" value={formData.pan} onChange={handleChange} />
          </div>
        </div>

        <div className={style.row}>
          <div>
            <label>Street Name</label>
            <input type="text" name="street" value={formData.street} onChange={handleChange} />
          </div>
          <div>
            <label>Area Name</label>
            <input type="text" name="area" value={formData.area} onChange={handleChange} />
          </div>
        </div>

        <div className={style.row}>
          <div>
            <label>Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} />
          </div>
          <div>
            <label>PIN</label>
            <input type="text" name="pin" value={formData.pin} onChange={handleChange} />
          </div>
        </div>

        <div className={style.row}>
          <div>
            <label>State</label>
            <input type="text" name="state" value={formData.state} onChange={handleChange} />
          </div>
          <div>
            <label>City</label>
            <input type="text" name="city" value={formData.city} onChange={handleChange} />
          </div>
        </div>

        <button type="submit" className={style.submitBtn}>Submit</button>
      </form>
    </div>
  );
};

export default UserProfile;
