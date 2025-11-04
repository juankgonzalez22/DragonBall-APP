import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { PlanetCard } from "@/components/PlanetCard";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from "react-native";
import { usePlanets } from "../../src/presentation/hooks/usePlanets";
import {
  Colors,
  globalStyles,
} from "../../src/presentation/styles/globalStyles";

/**
 * Pantalla de Planetas
 *
 * Características similares a la pantalla de personajes
 */
export default function PlanetsScreen() {
  const { planets, loading, error, loadMore, refresh, hasMore } = usePlanets();

  if (loading && planets.length === 0) {
    return <LoadingState message="Cargando planetas..." />;
  }

  if (error && planets.length === 0) {
    return <ErrorState message={error} onRetry={refresh} />;
  }

  const renderFooter = () => {
    if (!hasMore) return null;

    return (
      <View style={globalStyles.loadingFooter}>
        <ActivityIndicator size="small" color={Colors.primary} />
      </View>
    );
  };

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={planets}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <PlanetCard planet={item} />}
        contentContainerStyle={globalStyles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={refresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
}
