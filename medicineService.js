
const API_URL = "http://localhost:5000/api/medicines";

// Get all medicines
export const getMedicines = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch medicines");
  }

  const data = await response.json();
  return data.medicines;
};

// Add a medicine
export const addMedicine = async (medicine) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(medicine),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add medicine");
  }

  return data.medicine;
};

// Update a medicine
export const updateMedicine = async (id, medicine) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(medicine),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update medicine");
  }

  return data.medicine;
};

// Delete a medicine
export const deleteMedicine = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete medicine");
  }

  return data;
};
