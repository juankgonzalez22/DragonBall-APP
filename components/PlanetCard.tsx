import { Planet } from "@/src/domain/models/Planet.model";
import { globalStyles } from "@/src/presentation/styles/globalStyles";
import { Image } from "expo-image";
import React from "react";
import { Text, View } from "react-native";

/**
 * Componente de tarjeta de planeta
 */
interface PlanetCardProps {
  planet: Planet;
}

export const PlanetCard: React.FC<PlanetCardProps> = ({ planet }) => {
  return (
    <View style={globalStyles.planetCard}>
      {/* Imagen del planeta */}
      <Image
        source={{ uri: planet.image }}
        style={globalStyles.planetImage}
        contentFit="cover"
        transition={300}
      />

      {/* Información del planeta */}
      <View style={globalStyles.planetInfo}>
        <Text style={globalStyles.planetName}>{planet.name}</Text>

        {/* Estado del planeta */}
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
              {planet.isDestroyed ? "💥 Destruido" : "🌍 Activo"}
            </Text>
          </View>
        </View>

        <Text style={globalStyles.planetDescription} numberOfLines={3}>
          {planet.description}
        </Text>
      </View>
    </View>
  );
};
