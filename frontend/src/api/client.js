import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:5000";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export async function fetchTreatments() {
  const response = await apiClient.get("/api/treatments");
  return response.data.treatments;
}

export async function searchTreatment(query) {
  const response = await apiClient.get("/api/search", {
    params: { query },
  });
  return response.data;
}

export async function fetchTreatmentReport(treatment) {
  const response = await apiClient.get(`/api/report/${encodeURIComponent(treatment)}`);
  return response.data.report;
}

export async function compareTreatments(t1, t2) {
  const response = await apiClient.get("/api/compare", {
    params: { t1, t2 },
  });
  return response.data.comparison;
}

export async function fetchDiseaseMap() {
  const response = await apiClient.get("/api/disease-map");
  return response.data.mappings;
}

export async function fetchTreatmentFeatures(treatment) {
  const response = await apiClient.get(`/api/features/${encodeURIComponent(treatment)}`);
  return response.data.features;
}

export async function askTreatmentNavigator(message) {
  const response = await apiClient.post("/api/navigator", { message });
  return response.data;
}

export async function findSimilarPatients(filters) {
  const response = await apiClient.post("/api/similar-patients", filters);
  return response.data;
}
