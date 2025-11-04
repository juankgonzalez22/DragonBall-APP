import { globalStyles } from "@/src/presentation/styles/globalStyles";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

/**
 * Componente para mostrar estado de error
 */
interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <View style={globalStyles.errorContainer}>
      <Text style={globalStyles.errorText}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={globalStyles.retryButton} onPress={onRetry}>
          <Text style={globalStyles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
