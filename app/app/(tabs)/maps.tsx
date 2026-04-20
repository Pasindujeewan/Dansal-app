import MapView, { Marker } from "react-native-maps";
import { View, Text } from "react-native";
import { useState } from "react";

type Map = {
  id: number;
  name: string;
  lat: number;
  lng: number;
};

export default function MapScreen() {
  const [selected, setSelected] = useState<Map | null>(null);

  const dansalas = [
    { id: 1, name: "Rice Dansala", lat: 6.9271, lng: 79.8612 },
    { id: 2, name: "Rice Dansala", lat: 6.9271, lng: 69.8612 },
  ];

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 6.9271,
          longitude: 79.8612,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {dansalas.map((d) => (
          <Marker
            key={d.id}
            coordinate={{ latitude: d.lat, longitude: d.lng }}
            onPress={() => setSelected(d)}
          />
        ))}
      </MapView>

      {selected && (
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "white",
            padding: 16,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          }}
        >
          <Text style={{ fontWeight: "bold" }}>{selected.name}</Text>
          <Text>Free food available</Text>
        </View>
      )}
    </View>
  );
}
