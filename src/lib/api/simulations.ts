import { apiRequest } from "./client";

export type SimulationPayload = {
  name: string;
  riskAversion: number;
  disasterProbability: number;
  disasterSize: number;
  premium: number;
};

export function createSimulation(data: SimulationPayload) {
  return apiRequest("/api/simulations", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getSimulations() {
  return apiRequest("/api/simulations");
}

export function deleteSimulationById(id: string) {
  return apiRequest(`/api/simulations/${id}`, {
    method: "DELETE",
  });
}
