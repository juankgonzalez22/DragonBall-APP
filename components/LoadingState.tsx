import { Colors, globalStyles } from "@/src/presentation/styles/globalStyles";
import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

/**
 * Componente para mostrar estado de carga
 */
interface LoadingStateProps {
  message?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = "Cargando...",
}) => {
  return (
    <View style={globalStyles.loadingContainer}>
      <ActivityIndicator size="large" color={Colors.primary} />
      <Text style={globalStyles.loadingText}>{message}</Text>
    </View>
  );
};
