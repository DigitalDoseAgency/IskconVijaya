export const SRESTHA_GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbyuIACsRQxawy0MUw2ACpOiGf00Q5AzDEvazDmeeEC5EJ7wlQ-JwS12o56fzGdsy9_8Mw/exec";

export const SRESTHA_GENERAL_FEE = 200;
export const SRESTHA_WHATSAPP_NUMBER = "9281109457";
export const SRESTHA_WHATSAPP_LINK = `https://chat.whatsapp.com/DsLC06YVmI65Y18h4VRQ0Y?s=cl&p=a&iam=2`;

export const calculateAgeFromDob = (dobString) => {
  if (!dobString) return "";
  const parts = dobString.split("-");
  if (parts.length !== 3) return "";
  const birthYear = parseInt(parts[0], 10);
  const birthMonth = parseInt(parts[1], 10);
  const birthDay = parseInt(parts[2], 10);
  if (isNaN(birthYear) || isNaN(birthMonth) || isNaN(birthDay)) return "";

  const today = new Date();
  let age = today.getFullYear() - birthYear;
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();

  if (
    currentMonth < birthMonth ||
    (currentMonth === birthMonth && currentDay < birthDay)
  ) {
    age--;
  }

  return age >= 0 ? String(age) : "";
};

export const buildSresthaSheetPayload = ({
  details,
  registrationMode,
  paymentStatus,
  paymentMode,
  paymentId = "N/A",
  orderId = "N/A",
  registrationRef = "N/A",
  declaration = true,
}) => {
  const fullAddress = [
    details.doorNumber,
    details.streetName,
    details.areaLocality,
    details.city,
    details.state,
  ]
    .filter(Boolean)
    .join(", ");

  return {
    eventName: `Srestha Contest 2026 - General Public (${registrationMode})`,
    organiser: "ISKCON Vijayawada",
    registrationType: registrationMode,
    registrationRef,
    registrationFee: String(SRESTHA_GENERAL_FEE),
    paymentStatus,
    paymentMode,
    paymentId,
    orderId,
    fullName: details.fullName,
    dob: details.dob,
    age: calculateAgeFromDob(details.dob) || "N/A",
    classGrade: "N/A",
    schoolCollege: "General Public",
    guardianName: details.guardianName || "N/A",
    guardianMobile: details.contactNumber,
    contactNumber: details.contactNumber,
    whatsApp: details.whatsApp,
    email: details.email || "N/A",
    howDidYouKnow: details.howDidYouKnow || "N/A",
    doorNumber: details.doorNumber,
    streetName: details.streetName,
    areaLocality: details.areaLocality,
    city: details.city,
    state: details.state,
    pinCode: details.pinCode,
    address: details.pinCode
      ? `${fullAddress} - ${details.pinCode}`
      : fullAddress,
    declaration: declaration ? "Accepted" : "No",
    submittedAt: details.submittedAt || new Date().toLocaleString("en-IN"),
  };
};

export const submitSresthaRegistrationToSheet = async (options) => {
  const payload = buildSresthaSheetPayload(options);
  const formBody = new URLSearchParams(payload).toString();

  await fetch(SRESTHA_GOOGLE_SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody,
  });

  return true;
};
