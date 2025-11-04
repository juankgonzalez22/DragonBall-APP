import { apiClient } from "@/src/data/services/api.config";
import { Planet, PlanetsResponse } from "../../domain/models/Planet.model";

/**
 * Servicio de Planetas
 * Maneja todas las peticiones relacionadas con planetas
 */
export class PlanetService {
  /**
   * ENDPOINT 4: Obtener lista de planetas con paginación
   * GET /planets?page={page}&limit={limit}
   */
  static async getPlanets(
    page: number = 1,
    limit: number = 10
  ): Promise<PlanetsResponse> {
    try {
      const response = await apiClient.get<PlanetsResponse>("/planets", {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error("Error al obtener planetas:", error);
      throw error;
    }
  }

  /**
   * Obtener un planeta por ID
   * GET /planets/{id}
   */
  static async getPlanetById(id: number): Promise<Planet> {
    try {
      const response = await apiClient.get<Planet>(`/planets/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener planeta ${id}:`, error);
      throw error;
    }
  }
}
