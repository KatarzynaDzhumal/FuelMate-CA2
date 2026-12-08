import React, {useState} from "react";
import {
    View, Text, TextInput, TouchableOpacity,
    Linking, Platform
} from "react-native";

export default function Stations() {

    const [location, setLocation] = useState("Dublin");
    const [provider, setProvider] = useState("Petrol Station");
    const [search, setSearch] = useState("Petrol stations Dublin");

    const findStations = () => {
        setSearch(provider + " " + location);
    };

    const openMap = () => {
        Linking.openURL(
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(search)
        );
    };

    return (
        <View>

            <Text style={styles.heading}>
                Petrol Station Finder
            </Text>

            <Text>Find petrol stations in your area.</Text>

            <Text style={styles.label}>Enter Location</Text>

            <TextInput
                style={styles.input}
                placeholder="e.g. Naas"
                value={location}
                onChangeText={setLocation}
            />

            <Text style={styles.label}>Choose Provider</Text>

            {["Petrol Station", "Maxol", "Circle K",
              "Applegreen", "Texaco"].map((item) => (

                <TouchableOpacity
                    key={item}
                    style={{
                        backgroundColor: provider === item
                            ? "#23965C" : "#FFFFFF",
                        padding: 12,
                        borderRadius: 8,
                        marginBottom: 8
                    }}
                    onPress={() => setProvider(item)}
                >
                    <Text style={{
                        textAlign: "center",
                        color: provider === item
                            ? "white" : "#343A40"
                    }}>
                        {item}
                    </Text>

                </TouchableOpacity>
            ))}

            <TouchableOpacity
                style={styles.button}
                onPress={findStations}
            >
                <Text style={styles.buttonText}>
                    Find Stations
                </Text>
            </TouchableOpacity>

            <Text style={styles.heading}>Map</Text>

            <Text style={styles.label}>
                Showing: {search}
            </Text>

            {Platform.OS === "web" && (
                <iframe
                    title="Petrol Station Map"
                    width="100%"
                    height="350"
                    style={{
                        border: 0,
                        borderRadius: 10
                    }}
                    src={
                        "https://maps.google.com/maps?q=" +
                        encodeURIComponent(search) +
                        "&output=embed"
                    }
                />
            )}

            <TouchableOpacity
                style={styles.button}
                onPress={openMap}
            >
                <Text style={styles.buttonText}>
                    Open Google Maps
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = {

    heading: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#343A40",
        marginTop: 15,
        marginBottom: 15
    },

    label: {
        marginTop: 15,
        marginBottom: 10
    },

    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#CCCCCC",
        padding: 12,
        borderRadius: 8
    },

    button: {
        backgroundColor: "#23965C",
        padding: 12,
        borderRadius: 8,
        marginTop: 15,
        marginBottom: 10
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    }
};