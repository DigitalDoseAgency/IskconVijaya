import { createContext, useState, useEffect } from "react";

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [serviceRequests, setServiceRequests] = useState([]);
  const [family, setFamily] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [nityaSevaTransactions, setNityaSevaTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch Dashboard Data (from API)
  const fetchDashboardData = async (userId) => {
    setLoading(true);
    try {
      const [profileRes, serviceRes, familyRes, transactionsRes, nityaRes] =
        await Promise.all([
          fetch(`https://example.com/api/profile/${userId}`),
          fetch(`https://example.com/api/service-requests/${userId}`),
          fetch(`https://example.com/api/family/${userId}`),
          fetch(`https://example.com/api/transactions/${userId}`),
          fetch(`https://example.com/api/nitya-seva/${userId}`), // 🔹 extra API for nitya seva
        ]);

      const profileData = await profileRes.json();
      const serviceData = await serviceRes.json();
      const familyData = await familyRes.json();
      const transactionsData = await transactionsRes.json();
      const nityaData = await nityaRes.json();

      setProfile(profileData);
      setServiceRequests(serviceData);
      setFamily(familyData);
      setTransactions(transactionsData);
      setNityaSevaTransactions(nityaData);
    } catch (error) {
      console.error("Dashboard data fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Update Profile API
  const updateProfile = async (updatedData) => {
    try {
      const response = await fetch(
        `https://example.com/api/profile/${updatedData.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedData),
        }
      );

      if (!response.ok) throw new Error("Profile update failed");

      const updatedProfile = await response.json();
      setProfile(updatedProfile);
      return true;
    } catch (error) {
      console.error("Profile update error:", error);
      return false;
    }
  };

  // 🔹 Service Request CRUD (unchanged)
  const addServiceRequest = async (newRequest) => {
    try {
      const response = await fetch(`https://example.com/api/service-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRequest),
      });

      if (!response.ok) throw new Error("Failed to add service request");

      const createdRequest = await response.json();
      setServiceRequests((prev) => [...prev, createdRequest]);
      return true;
    } catch (error) {
      console.error("Add service request error:", error);
      return false;
    }
  };

  const updateServiceRequest = async (id, updatedData) => {
    try {
      const response = await fetch(
        `https://example.com/api/service-requests/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedData),
        }
      );

      if (!response.ok) throw new Error("Failed to update service request");

      const updatedRequest = await response.json();
      setServiceRequests((prev) =>
        prev.map((req) => (req.id === id ? updatedRequest : req))
      );
      return true;
    } catch (error) {
      console.error("Update service request error:", error);
      return false;
    }
  };

  const deleteServiceRequest = async (id) => {
    try {
      const response = await fetch(
        `https://example.com/api/service-requests/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Failed to delete service request");

      setServiceRequests((prev) => prev.filter((req) => req.id !== id));
      return true;
    } catch (error) {
      console.error("Delete service request error:", error);
      return false;
    }
  };

  // 🔹 Family CRUD (unchanged)
  const addRelative = (newRelative) => {
    setFamily((prev) => [...prev, { id: Date.now(), ...newRelative }]);
  };

  const updateRelative = (id, updatedData) => {
    setFamily((prev) =>
      prev.map((rel) => (rel.id === id ? { ...rel, ...updatedData } : rel))
    );
  };

  const deleteRelative = (id) => {
    setFamily((prev) => prev.filter((rel) => rel.id !== id));
  };

  // 🟢 Dummy Data for Testing
  useEffect(() => {
    const dummyProfile = {
      id: 1,
      name: "Saurabh Shelar",
      email: "saurabhshelar514@gmail.com",
      mobile: "9930294912",
      pan: "ABCDE1234F",
      street: "MG Road",
      area: "Camp",
      address: "Flat 201, Sunshine Apartments",
      city: "Pune",
      state: "Maharashtra",
      pin: "411001",
      relatives: [
        { name: "Rohit Shelar", relation: "Brother", dob: "1995-08-10", ma: "Yes" },
        { name: "Anita Shelar", relation: "Mother", dob: "1970-04-15", ma: "No" },
      ],
    };

    setProfile(dummyProfile);
    setFamily(dummyProfile.relatives);
    setServiceRequests([
      {
        id: 1,
        requestedBy: "Saurabh Shelar",
        service: "Dog Walking",
        address: "MG Road, Pune",
        createdOn: "2025-09-10",
        status: "Pending",
      },
    ]);
    setTransactions([
      {
        id: 1,
        date: "2025-08-01",
        type: "Donation",
        amount: 500,
        receiptNo: "TXN12345",
      },
      {
        id: 2,
        date: "2025-08-15",
        type: "Membership",
        amount: 1200,
        receiptNo: "TXN67890",
      },
    ]);
    setNityaSevaTransactions([
      {
        id: 1,
        date: "2025-07-20",
        type: "Nitya Seva",
        amount: 2100,
        receiptNo: "NITYA001",
      },
    ]);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        profile,
        serviceRequests,
        family,
        transactions,
        nityaSevaTransactions, // 🔹 extra
        loading,
        fetchDashboardData,
        updateProfile,
        addServiceRequest,
        updateServiceRequest,
        deleteServiceRequest,
        addRelative,
        updateRelative,
        deleteRelative,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
