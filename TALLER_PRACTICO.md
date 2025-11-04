# Taller Práctico: Aplicación Dragon Ball con React Native y Expo

## 📚 Tabla de Contenidos

1. [Introducción](#introducción)
2. [Requisitos Previos](#requisitos-previos)
3. [Configuración Inicial del Proyecto](#configuración-inicial-del-proyecto)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Paso 1: Instalación de Dependencias](#paso-1-instalación-de-dependencias)
6. [Paso 2: Configuración de la API](#paso-2-configuración-de-la-api)
7. [Paso 3: Modelos de Datos](#paso-3-modelos-de-datos)
8. [Paso 4: Servicios de API](#paso-4-servicios-de-api)
9. [Paso 5: Hooks Personalizados](#paso-5-hooks-personalizados)
10. [Paso 6: Estilos Globales](#paso-6-estilos-globales)
11. [Paso 7: Componentes Reutilizables](#paso-7-componentes-reutilizables)
12. [Paso 8: Pantallas de la Aplicación](#paso-8-pantallas-de-la-aplicación)
13. [Paso 9: Navegación con Tabs](#paso-9-navegación-con-tabs)
14. [Buenas Prácticas y Optimizaciones](#buenas-prácticas-y-optimizaciones)

---

## Introducción

En este taller construiremos una aplicación móvil completa para visualizar información sobre personajes y planetas del universo Dragon Ball. Aprenderemos:

- ✅ Arquitectura limpia en React Native
- ✅ Consumo de APIs REST con Axios
- ✅ Hooks personalizados para lógica reutilizable
- ✅ Navegación con Expo Router
- ✅ Gestión de estados de carga y errores
- ✅ Diseño responsive y atractivo

**API utilizada:** [Dragon Ball API](https://dragonball-api.com/api)

---

## Requisitos Previos

### Software necesario:

- **Node.js** (v16 o superior) - [Descargar](https://nodejs.org/)
- **npm** o **yarn** - Incluido con Node.js
- **Expo Go** app en tu teléfono móvil
  - [iOS](https://apps.apple.com/app/expo-go/id982107779)
  - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Conocimientos previos:

- JavaScript/TypeScript básico
- Conceptos de React (componentes, hooks, estado)
- Promesas y async/await

---

## Configuración Inicial del Proyecto

### Paso 1: Crear el proyecto con Expo

```bash
npx create-expo-app@latest dragon-ball-app --template tabs
cd dragon-ball-app
```

**¿Por qué Expo?**
- Simplifica el desarrollo de apps React Native
- No necesitas configurar Xcode/Android Studio
- Hot reload instantáneo
- Fácil preview en dispositivos reales

**Template `tabs`:**
- Incluye navegación por pestañas pre-configurada
- Usa Expo Router (navegación basada en archivos)
- Estructura de carpetas organizada

---

## Estructura del Proyecto

Vamos a organizar nuestro código siguiendo **Clean Architecture**:

```
dragon-ball-app/
├── app/                          # Rutas de la aplicación (Expo Router)
│   ├── (tabs)/                   # Rutas con navegación por tabs
│   │   ├── _layout.tsx          # Configuración de tabs
│   │   ├── index.tsx            # Tab 1: Lista de personajes
│   │   └── explore.tsx          # Tab 2: Lista de planetas
│   └── character/
│       └── [id].tsx             # Pantalla de detalle (ruta dinámica)
│
├── components/                   # Componentes reutilizables
│   ├── CharacterCard.tsx        # Tarjeta de personaje
│   ├── PlanetCard.tsx           # Tarjeta de planeta
│   ├── LoadingState.tsx         # Estado de carga
│   └── ErrorState.tsx           # Estado de error
│
├── src/                          # Lógica de negocio
│   ├── data/                    # Capa de datos
│   │   └── services/
│   │       ├── api.config.ts    # Configuración de Axios
│   │       ├── character.service.ts
│   │       └── planet.service.ts
│   │
│   ├── domain/                  # Modelos de dominio
│   │   └── models/
│   │       ├── Character.model.ts
│   │       ├── Transformation.model.ts
│   │       └── Planet.model.ts
│   │
│   └── presentation/            # Capa de presentación
│       ├── hooks/               # Custom hooks
│       │   ├── useCharacters.ts
│       │   ├── useCharacterDetail.ts
│       │   └── usePlanets.ts
│       │
│       └── styles/
│           └── globalStyles.ts  # Estilos compartidos
│
└── package.json
```

**Ventajas de esta estructura:**
- 📁 **Separación de responsabilidades**: Cada capa tiene un propósito claro
- 🔄 **Reutilización**: Componentes y hooks compartidos
- 🧪 **Testeable**: Lógica separada de UI
- 📈 **Escalable**: Fácil agregar nuevas features

---

## Paso 1: Instalación de Dependencias

### Paquetes necesarios:

```bash
npm install axios
```

### ¿Qué es cada paquete?

#### **axios**
- Cliente HTTP para hacer peticiones a APIs
- Más completo que `fetch` nativo
- Interceptores para logging y manejo de errores
- Transformación automática de JSON

**Alternativas:**
- `fetch` (nativo, pero más verboso)
- `react-query` (para caché avanzado)

---

## Paso 2: Configuración de la API

### Crear archivo: `src/data/services/api.config.ts`

```typescript
import axios from "axios";

/**
 * Configuración base de Axios
 * - Define la URL base de la API
 * - Configura timeout para evitar peticiones colgadas
 * - Establece headers por defecto
 */
export const apiClient = axios.create({
  baseURL: "https://dragonball-api.com/api",
  timeout: 10000, // 10 segundos máximo
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Interceptor para logging de peticiones
 * Útil para debugging en desarrollo
 */
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🚀 Petición: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Interceptor para manejo de respuestas y errores
 */
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ Respuesta exitosa de: ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error(`❌ Error en: ${error.config?.url}`, error.message);
    return Promise.reject(error);
  }
);
```

### 📖 Conceptos clave:

**`baseURL`**:
- Evita repetir la URL en cada petición
- Facilita cambiar entre entornos (dev/prod)

**`timeout`**:
- Previene que la app se quede esperando indefinidamente
- Mejora experiencia de usuario

**Interceptores**:
- Código que se ejecuta antes/después de cada petición
- Útiles para:
  - Logging y debugging
  - Agregar tokens de autenticación
  - Manejo centralizado de errores
  - Transformación de datos

---

## Paso 3: Modelos de Datos

Los modelos definen la **estructura de los datos** que vienen de la API.

### Crear archivo: `src/domain/models/Character.model.ts`

```typescript
import { Transformation } from "./Transformation.model";

/**
 * Modelo de Personaje
 * Define la estructura de datos de un personaje de Dragon Ball
 */
export interface Character {
  id: number;
  name: string;
  ki: string;                    // Nivel de poder
  maxKi: string;                 // Poder máximo
  race: string;                  // Raza (Saiyan, Namekian, etc.)
  gender: string;                // Género
  description: string;           // Descripción del personaje
  image: string;                 // URL de la imagen
  affiliation: string;           // Afiliación (Z Fighter, etc.)
  deletedAt: string | null;
  transformations: Transformation[]; // Array de transformaciones
}

/**
 * Respuesta paginada de personajes
 */
export interface CharactersResponse {
  items: Character[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: {
    first: string;
    previous: string;
    next: string;
    last: string;
  };
}
```

### Crear archivo: `src/domain/models/Transformation.model.ts`

```typescript
/**
 * Modelo de Transformación
 * Representa las transformaciones de los personajes
 */
export interface Transformation {
  id: number;
  name: string;
  image: string;
  ki: string;
  deletedAt: string | null;
}
```

### Crear archivo: `src/domain/models/Planet.model.ts`

```typescript
/**
 * Modelo de Planeta
 */
export interface Planet {
  id: number;
  name: string;
  isDestroyed: boolean;
  description: string;
  image: string;
  deletedAt: string | null;
}

/**
 * Respuesta paginada de planetas
 */
export interface PlanetsResponse {
  items: Planet[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: {
    first: string;
    previous: string;
    next: string;
    last: string;
  };
}
```

### 📖 ¿Por qué usar TypeScript?

- ✅ **Autocompletado**: Tu editor sugiere propiedades
- ✅ **Errores en tiempo de desarrollo**: Antes de ejecutar
- ✅ **Refactoring seguro**: Cambios sin romper código
- ✅ **Documentación viva**: Los tipos son documentación

---

## Paso 4: Servicios de API

Los servicios encapsulan la **lógica de comunicación con la API**.

### Crear archivo: `src/data/services/character.service.ts`

```typescript
import { apiClient } from "./api.config";
import {
  Character,
  CharactersResponse,
} from "../../domain/models/Character.model";

/**
 * Servicio de Personajes
 * Maneja todas las peticiones relacionadas con personajes
 */
export class CharacterService {
  /**
   * ENDPOINT 1: Obtener lista de personajes con paginación
   * GET /characters?page={page}&limit={limit}
   */
  static async getCharacters(
    page: number = 1,
    limit: number = 10
  ): Promise<CharactersResponse> {
    try {
      const response = await apiClient.get<CharactersResponse>("/characters", {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error("Error al obtener personajes:", error);
      throw error;
    }
  }

  /**
   * ENDPOINT 2: Obtener un personaje por ID
   * GET /characters/{id}
   *
   * Retorna toda la información del personaje, incluyendo:
   * - Datos básicos (nombre, ki, raza, etc.)
   * - Transformaciones (array de transformaciones)
   * - Planeta de origen
   */
  static async getCharacterById(id: number): Promise<Character> {
    try {
      const response = await apiClient.get<Character>(`/characters/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener personaje ${id}:`, error);
      throw error;
    }
  }
}
```

### Crear archivo: `src/data/services/planet.service.ts`

```typescript
import { apiClient } from "./api.config";
import { Planet, PlanetsResponse } from "../../domain/models/Planet.model";

/**
 * Servicio de Planetas
 */
export class PlanetService {
  /**
   * Obtener lista de planetas con paginación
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
}
```

### 📖 Patrón de diseño: Service Layer

**Ventajas:**
- ✅ **Centralización**: Un solo lugar para cambiar URLs
- ✅ **Reutilización**: Usa el mismo servicio en múltiples componentes
- ✅ **Testing**: Fácil mockear para tests
- ✅ **Manejo de errores**: Lógica centralizada

---

## Paso 5: Hooks Personalizados

Los hooks encapsulan **lógica de estado y efectos secundarios**.

### Crear archivo: `src/presentation/hooks/useCharacters.ts`

```typescript
import { useEffect, useState } from "react";
import { CharacterService } from "../../data/services/character.service";
import { Character } from "../../domain/models/Character.model";

/**
 * Hook personalizado para manejar la lista de personajes
 *
 * Responsabilidades:
 * - Obtener lista de personajes
 * - Manejar estados de carga
 * - Manejar errores
 * - Implementar paginación
 */
export const useCharacters = (initialPage: number = 1) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(initialPage);
  const [hasMore, setHasMore] = useState<boolean>(true);

  /**
   * Función para cargar personajes
   */
  const fetchCharacters = async (pageNumber: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await CharacterService.getCharacters(pageNumber, 10);

      if (pageNumber === 1) {
        setCharacters(response.items);
      } else {
        // Agregar más personajes (paginación)
        setCharacters((prev) => [...prev, ...response.items]);
      }

      // Verificar si hay más páginas
      setHasMore(response.meta.currentPage < response.meta.totalPages);
    } catch (err) {
      setError("Error al cargar personajes. Intenta nuevamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Cargar más personajes (siguiente página)
   */
  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchCharacters(nextPage);
    }
  };

  /**
   * Recargar personajes (pull to refresh)
   */
  const refresh = () => {
    setPage(1);
    fetchCharacters(1);
  };

  // Cargar personajes al montar el componente
  useEffect(() => {
    fetchCharacters(page);
  }, []);

  return {
    characters,
    loading,
    error,
    loadMore,
    refresh,
    hasMore,
  };
};
```

### Crear archivo: `src/presentation/hooks/useCharacterDetail.ts`

```typescript
import { useEffect, useState } from "react";
import { CharacterService } from "../../data/services/character.service";
import { Character } from "../../domain/models/Character.model";
import { Transformation } from "../../domain/models/Transformation.model";

/**
 * Hook para manejar el detalle de un personaje y sus transformaciones
 *
 * Las transformaciones vienen incluidas en el objeto del personaje
 * desde el endpoint /characters/{id}
 */
export const useCharacterDetail = (characterId: number) => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [transformations, setTransformations] = useState<Transformation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacterData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Obtener datos del personaje (incluye transformaciones)
        const characterData = await CharacterService.getCharacterById(
          characterId
        );
        setCharacter(characterData);

        // Las transformaciones ya vienen en el objeto del personaje
        setTransformations(characterData.transformations || []);
      } catch (err) {
        setError("Error al cargar detalles del personaje.");
        console.error("Error crítico:", err);
      } finally {
        setLoading(false);
      }
    };

    // Ejecutar la carga de datos solo si hay un characterId válido
    if (characterId) {
      fetchCharacterData();
    }
  }, [characterId]);

  return {
    character,
    transformations,
    loading,
    error,
  };
};
```

### Crear archivo: `src/presentation/hooks/usePlanets.ts`

```typescript
import { useEffect, useState } from "react";
import { PlanetService } from "../../data/services/planet.service";
import { Planet } from "../../domain/models/Planet.model";

export const usePlanets = (initialPage: number = 1) => {
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(initialPage);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchPlanets = async (pageNumber: number) => {
    try {
      setLoading(true);
      setError(null);

      const response = await PlanetService.getPlanets(pageNumber, 10);

      if (pageNumber === 1) {
        setPlanets(response.items);
      } else {
        setPlanets((prev) => [...prev, ...response.items]);
      }

      setHasMore(response.meta.currentPage < response.meta.totalPages);
    } catch (err) {
      setError("Error al cargar planetas. Intenta nuevamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPlanets(nextPage);
    }
  };

  const refresh = () => {
    setPage(1);
    fetchPlanets(1);
  };

  useEffect(() => {
    fetchPlanets(page);
  }, []);

  return {
    planets,
    loading,
    error,
    loadMore,
    refresh,
    hasMore,
  };
};
```

### 📖 ¿Por qué Custom Hooks?

**Ventajas:**
- ✅ **Reutilización de lógica**: Usa el mismo hook en varios componentes
- ✅ **Separación de responsabilidades**: UI separada de lógica
- ✅ **Testing**: Prueba lógica sin renderizar componentes
- ✅ **Código limpio**: Componentes más simples

---

## Paso 6: Estilos Globales

### Crear archivo: `src/presentation/styles/globalStyles.ts`

```typescript
import { StyleSheet } from "react-native";

/**
 * Paleta de colores de la aplicación
 */
export const Colors = {
  primary: "#FF6B00",       // Naranja Dragon Ball
  secondary: "#FFD700",     // Dorado
  background: "#1A1A2E",    // Fondo oscuro
  cardBackground: "#16213E",// Fondo de tarjetas
  text: "#FFFFFF",          // Texto principal
  textSecondary: "#B8B8B8", // Texto secundario
  success: "#4CAF50",       // Verde
  error: "#F44336",         // Rojo
  border: "#2E2E48",        // Bordes
};

/**
 * Estilos globales de la aplicación
 */
export const globalStyles = StyleSheet.create({
  // === CONTENEDORES ===
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  // === TARJETAS DE PERSONAJES ===
  characterCard: {
    flexDirection: "row",
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  characterImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    backgroundColor: Colors.border,
  },

  characterInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },

  characterName: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 4,
  },

  characterRace: {
    fontSize: 14,
    color: Colors.secondary,
    marginBottom: 2,
  },

  characterKi: {
    fontSize: 12,
    color: Colors.textSecondary,
  },

  // === TARJETAS DE PLANETAS ===
  planetCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },

  planetImage: {
    width: "100%",
    height: 200,
    backgroundColor: Colors.border,
  },

  planetInfo: {
    padding: 16,
  },

  planetName: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 8,
  },

  planetDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  planetStatus: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: Colors.border,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.text,
  },

  statusDestroyed: {
    backgroundColor: Colors.error,
  },

  statusActive: {
    backgroundColor: Colors.success,
  },

  // === DETALLE DE PERSONAJE ===
  detailContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  detailHeader: {
    alignItems: "center",
    paddingVertical: 24,
    backgroundColor: Colors.cardBackground,
  },

  detailImage: {
    width: 200,
    height: 250,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: Colors.primary,
    backgroundColor: Colors.border,
  },

  detailName: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 8,
  },

  detailRace: {
    fontSize: 18,
    color: Colors.secondary,
  },

  detailContent: {
    padding: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.text,
    marginTop: 16,
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  infoLabel: {
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: "500",
  },

  infoValue: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: "bold",
  },

  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginTop: 8,
  },

  // === TRANSFORMACIONES ===
  transformationCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  transformationImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: Colors.border,
  },

  transformationInfo: {
    flex: 1,
    marginLeft: 12,
  },

  transformationName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 4,
  },

  transformationKi: {
    fontSize: 14,
    color: Colors.secondary,
  },

  // === ESTADOS ===
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: Colors.textSecondary,
  },

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: Colors.background,
  },

  errorText: {
    fontSize: 16,
    color: Colors.error,
    textAlign: "center",
    marginBottom: 16,
  },

  retryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },

  retryButtonText: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  // === FOOTER DE CARGA ===
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },

  listContent: {
    padding: 16,
  },

  // === TABS ===
  tabBarStyle: {
    backgroundColor: Colors.cardBackground,
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    height: 60,
  },
});
```

### 📖 Principios de diseño:

- **Consistencia**: Mismos colores y espaciados
- **Reutilización**: Estilos compartidos
- **Mantenibilidad**: Cambio centralizado
- **Escalabilidad**: Fácil agregar nuevos estilos

---

## Paso 7: Componentes Reutilizables

### Crear archivo: `components/LoadingState.tsx`

```typescript
import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { globalStyles } from "../src/presentation/styles/globalStyles";

interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Cargando...",
}) => {
  return (
    <View style={globalStyles.loadingContainer}>
      <ActivityIndicator size="large" color="#FF6B00" />
      <Text style={globalStyles.loadingText}>{message}</Text>
    </View>
  );
};
```

### Crear archivo: `components/ErrorState.tsx`

```typescript
import React from "react";
import { Text, View } from "react-native";
import { globalStyles } from "../src/presentation/styles/globalStyles";

interface ErrorStateProps {
  message: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message }) => {
  return (
    <View style={globalStyles.errorContainer}>
      <Text style={globalStyles.errorText}>{message}</Text>
    </View>
  );
};
```

### Crear archivo: `components/CharacterCard.tsx`

```typescript
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Character } from "../src/domain/models/Character.model";
import { globalStyles } from "../src/presentation/styles/globalStyles";

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/character/${character.id}`);
  };

  return (
    <TouchableOpacity
      style={globalStyles.characterCard}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: character.image }}
        style={globalStyles.characterImage}
        contentFit="contain"
        transition={300}
      />

      <View style={globalStyles.characterInfo}>
        <Text style={globalStyles.characterName} numberOfLines={1}>
          {character.name}
        </Text>
        <Text style={globalStyles.characterRace}>
          {character.race} • {character.gender}
        </Text>
        <Text style={globalStyles.characterKi}>Ki: {character.ki}</Text>
      </View>
    </TouchableOpacity>
  );
};
```

### Crear archivo: `components/PlanetCard.tsx`

```typescript
import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";
import { Planet } from "../src/domain/models/Planet.model";
import { globalStyles } from "../src/presentation/styles/globalStyles";

interface PlanetCardProps {
  planet: Planet;
}

export const PlanetCard: React.FC<PlanetCardProps> = ({ planet }) => {
  return (
    <View style={globalStyles.planetCard}>
      <Image
        source={{ uri: planet.image }}
        style={globalStyles.planetImage}
        contentFit="cover"
        transition={300}
      />

      <View style={globalStyles.planetInfo}>
        <Text style={globalStyles.planetName}>{planet.name}</Text>
        <Text style={globalStyles.planetDescription} numberOfLines={3}>
          {planet.description}
        </Text>

        <View style={globalStyles.planetStatus}>
          <View
            style={[
              globalStyles.statusBadge,
              planet.isDestroyed
                ? globalStyles.statusDestroyed
                : globalStyles.statusActive,
            ]}
          >
            <Text style={globalStyles.statusText}>
              {planet.isDestroyed ? "Destruido" : "Activo"}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
```

### 📖 Componentes reutilizables:

**Características:**
- ✅ **Props tipadas**: TypeScript asegura uso correcto
- ✅ **Responsabilidad única**: Cada componente hace una cosa
- ✅ **Composición**: Se combinan para crear UIs complejas

---

## Paso 8: Pantallas de la Aplicación

### Actualizar: `app/(tabs)/index.tsx` (Lista de Personajes)

```typescript
import React from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import { CharacterCard } from "../../components/CharacterCard";
import { ErrorState } from "../../components/ErrorState";
import { LoadingState } from "../../components/LoadingState";
import { Character } from "../../src/domain/models/Character.model";
import { useCharacters } from "../../src/presentation/hooks/useCharacters";
import { globalStyles } from "../../src/presentation/styles/globalStyles";

/**
 * Pantalla principal de personajes
 */
export default function CharactersScreen() {
  const { characters, loading, error, loadMore, refresh } = useCharacters();

  // Estado de carga inicial
  if (loading && characters.length === 0) {
    return <LoadingState message="Cargando personajes..." />;
  }

  // Estado de error
  if (error && characters.length === 0) {
    return <ErrorState message={error} />;
  }

  // Renderizar cada personaje
  const renderCharacter = ({ item }: { item: Character }) => (
    <CharacterCard character={item} />
  );

  // Footer de la lista
  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={globalStyles.footerLoader}>
        <Text>Cargando más personajes...</Text>
      </View>
    );
  };

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCharacter}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        contentContainerStyle={globalStyles.listContent}
      />
    </View>
  );
}
```

### Actualizar: `app/(tabs)/explore.tsx` (Lista de Planetas)

```typescript
import React from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { ErrorState } from "../../components/ErrorState";
import { LoadingState } from "../../components/LoadingState";
import { PlanetCard } from "../../components/PlanetCard";
import { Planet } from "../../src/domain/models/Planet.model";
import { usePlanets } from "../../src/presentation/hooks/usePlanets";
import { globalStyles } from "../../src/presentation/styles/globalStyles";

/**
 * Pantalla de planetas
 */
export default function PlanetsScreen() {
  const { planets, loading, error, loadMore, refresh } = usePlanets();

  if (loading && planets.length === 0) {
    return <LoadingState message="Cargando planetas..." />;
  }

  if (error && planets.length === 0) {
    return <ErrorState message={error} />;
  }

  const renderPlanet = ({ item }: { item: Planet }) => (
    <PlanetCard planet={item} />
  );

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={planets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPlanet}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        contentContainerStyle={globalStyles.listContent}
      />
    </View>
  );
}
```

### Crear: `app/character/[id].tsx` (Detalle de Personaje)

```typescript
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { FlatList, ScrollView, Text, View } from "react-native";
import { Transformation } from "../../src/domain/models/Transformation.model";
import { useCharacterDetail } from "../../src/presentation/hooks/useCharacterDetail";
import { globalStyles } from "../../src/presentation/styles/globalStyles";

/**
 * Pantalla de detalle de personaje
 */
export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Validación del ID
  if (!id) {
    return <LoadingState message="Cargando detalles..." />;
  }

  const characterId = parseInt(id as string, 10);

  if (isNaN(characterId)) {
    return <ErrorState message="ID de personaje inválido" />;
  }

  const { character, transformations, loading, error } =
    useCharacterDetail(characterId);

  if (loading) {
    return <LoadingState message="Cargando detalles..." />;
  }

  if (error || !character) {
    return <ErrorState message={error || "Personaje no encontrado"} />;
  }

  // Renderizar tarjeta de transformación
  const renderTransformation = ({ item }: { item: Transformation }) => (
    <View style={globalStyles.transformationCard}>
      <Image
        source={{ uri: item.image }}
        style={globalStyles.transformationImage}
        contentFit="contain"
      />
      <View style={globalStyles.transformationInfo}>
        <Text style={globalStyles.transformationName}>{item.name}</Text>
        <Text style={globalStyles.transformationKi}>Ki: {item.ki}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView style={globalStyles.detailContainer}>
      {/* Header con imagen y nombre */}
      <View style={globalStyles.detailHeader}>
        <Image
          source={{ uri: character.image }}
          style={globalStyles.detailImage}
          contentFit="contain"
          transition={300}
        />
        <Text style={globalStyles.detailName}>{character.name}</Text>
        <Text style={globalStyles.detailRace}>{character.race}</Text>
      </View>

      {/* Contenido principal */}
      <View style={globalStyles.detailContent}>
        {/* Información básica */}
        <Text style={globalStyles.sectionTitle}>Información</Text>

        <View style={globalStyles.infoRow}>
          <Text style={globalStyles.infoLabel}>Género:</Text>
          <Text style={globalStyles.infoValue}>{character.gender}</Text>
        </View>

        <View style={globalStyles.infoRow}>
          <Text style={globalStyles.infoLabel}>Ki Base:</Text>
          <Text style={globalStyles.infoValue}>{character.ki}</Text>
        </View>

        <View style={globalStyles.infoRow}>
          <Text style={globalStyles.infoLabel}>Ki Máximo:</Text>
          <Text style={globalStyles.infoValue}>{character.maxKi}</Text>
        </View>

        <View style={globalStyles.infoRow}>
          <Text style={globalStyles.infoLabel}>Afiliación:</Text>
          <Text style={globalStyles.infoValue}>{character.affiliation}</Text>
        </View>

        {/* Descripción */}
        <Text style={globalStyles.sectionTitle}>Descripción</Text>
        <Text style={globalStyles.description}>{character.description}</Text>

        {/* Transformaciones */}
        {transformations.length > 0 && (
          <>
            <Text style={globalStyles.sectionTitle}>
              Transformaciones ({transformations.length})
            </Text>
            <FlatList
              data={transformations}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderTransformation}
              scrollEnabled={false}
            />
          </>
        )}
      </View>
    </ScrollView>
  );
}
```

### 📖 Conceptos de React Native:

**FlatList:**
- Renderiza listas optimizadas
- Solo renderiza elementos visibles
- Perfecto para listas largas

**ScrollView:**
- Para contenido scrolleable
- Renderiza todo el contenido
- Usa para listas cortas

**RefreshControl:**
- Pull to refresh
- Patrón común en mobile

---

## Paso 9: Navegación con Tabs

### Actualizar: `app/(tabs)/_layout.tsx`

```typescript
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Colors, globalStyles } from "../../src/presentation/styles/globalStyles";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.cardBackground,
        },
        headerTintColor: Colors.text,
        tabBarStyle: globalStyles.tabBarStyle,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Personajes",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Planetas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="planet" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
```

### 📖 Expo Router:

**Navegación basada en archivos:**
- `app/(tabs)/index.tsx` → `/`
- `app/(tabs)/explore.tsx` → `/explore`
- `app/character/[id].tsx` → `/character/:id`

**Ventajas:**
- ✅ Estructura clara
- ✅ Deep linking automático
- ✅ Type-safe navigation

---

## Buenas Prácticas y Optimizaciones

### 1. **Manejo de estados**

```typescript
// ✅ BUENO: Estados específicos
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

// ❌ MALO: Estado genérico
const [state, setState] = useState({ loading: false, error: null });
```

### 2. **Tipado fuerte**

```typescript
// ✅ BUENO: Interfaces bien definidas
interface Character {
  id: number;
  name: string;
  // ...
}

// ❌ MALO: Tipado any
const character: any = await fetch(...);
```

### 3. **Gestión de errores**

```typescript
// ✅ BUENO: Try-catch con mensajes claros
try {
  const data = await api.get('/characters');
} catch (error) {
  console.error('Error al obtener personajes:', error);
  setError('Error al cargar personajes');
}

// ❌ MALO: Sin manejo de errores
const data = await api.get('/characters');
```

### 4. **Optimización de listas**

```typescript
// ✅ BUENO: keyExtractor único
<FlatList
  data={characters}
  keyExtractor={(item) => item.id.toString()}
/>

// ❌ MALO: Usar índice como key
<FlatList
  data={characters}
  keyExtractor={(item, index) => index.toString()}
/>
```

### 5. **Separación de responsabilidades**

```
✅ BUENO:
- Servicios: Llamadas a API
- Hooks: Lógica de estado
- Componentes: Solo UI

❌ MALO:
- Todo mezclado en el componente
```

---

## Ejecutar la Aplicación

### Desarrollo:

```bash
# Iniciar servidor de desarrollo
npm start

# Escanea el QR con Expo Go en tu teléfono
```

### Comandos útiles:

```bash
# Limpiar caché
npm start -- --clear

# Ejecutar en iOS (requiere Mac)
npm run ios

# Ejecutar en Android
npm run android
```

---

## Ejercicios Propuestos

### Nivel Básico:
1. Agregar un campo de búsqueda para filtrar personajes
2. Cambiar los colores del tema
3. Agregar más información en las tarjetas

### Nivel Intermedio:
4. Implementar favoritos con AsyncStorage
5. Agregar animaciones de transición
6. Crear filtros por raza/afiliación

### Nivel Avanzado:
7. Implementar modo offline con caché
8. Agregar tests unitarios
9. Optimizar rendimiento con React.memo

---

## Recursos Adicionales

### Documentación:
- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TypeScript](https://www.typescriptlang.org/)

### APIs similares para practicar:
- [PokeAPI](https://pokeapi.co/)
- [Rick and Morty API](https://rickandmortyapi.com/)
- [Star Wars API](https://swapi.dev/)

---

## Conclusión

Has aprendido a construir una aplicación móvil completa con:

✅ Arquitectura limpia y escalable
✅ TypeScript para código robusto
✅ Custom hooks para lógica reutilizable
✅ Navegación moderna con Expo Router
✅ Diseño atractivo y profesional
✅ Manejo de estados de carga y errores
✅ Paginación infinita
✅ Pull to refresh

**¡Felicidades! 🎉**

---

## Contacto y Soporte

Para dudas o sugerencias sobre este taller:
- Crea un issue en el repositorio
- Consulta la documentación oficial
- Únete a la comunidad de Expo en Discord

**¡Happy Coding! 🚀**
