import React, {useState} from "react";
import {View, Text, TextInput, TouchableOpacity} from "react-native";

export default function Compare() {

    const [litres, setLitres] = useState("");
    const [price1, setPrice1] = useState("");
    const [price2, setPrice2] = useState("");
    const [result, setResult] = useState("");

    const calculate = () => {

        const l = Number(litres);
        const p1 = Number(price1);
        const p2 = Number(price2);

        if (!Number.isFinite(l) || !Number.isFinite(p1) ||
            !Number.isFinite(p2) || l <= 0 || p1 <= 0 || p2 <= 0) {
            setResult("Please enter valid numbers.");
            return;
        }

        const cost1 = l * p1;
        const cost2 = l * p2;
        const savings = Math.abs(cost1 - cost2);

        let cheaper = "";

        if (cost1 < cost2) {
            cheaper = "Station 1 is cheaper.";
        } else if (cost2 < cost1) {
            cheaper = "Station 2 is cheaper.";
        } else {
            cheaper = "Both stations cost the same.";
        }

        setResult(
            "Station 1: €" + cost1.toFixed(2) +
            "\nStation 2: €" + cost2.toFixed(2) +
            "\n\n" + cheaper +
            "\nYou could save €" + savings.toFixed(2)
        );
    };

    return (
        <View>

            <Text style={styles.heading}>
                Fuel Price Comparison
            </Text>

            <Text>Compare fuel prices and save money.</Text>

            <Text style={styles.label}>Litres Needed</Text>

            <TextInput
                style={styles.input}
                placeholder="e.g. 40"
                keyboardType="decimal-pad"
                value={litres}
                onChangeText={setLitres}
            />

            <Text style={styles.label}>
                Station 1 Price per Litre (€)
            </Text>

            <TextInput
                style={styles.input}
                placeholder="e.g. 1.75"
                keyboardType="decimal-pad"
                value={price1}
                onChangeText={setPrice1}
            />

            <Text style={styles.label}>
                Station 2 Price per Litre (€)
            </Text>

            <TextInput
                style={styles.input}
                placeholder="e.g. 1.65"
                keyboardType="decimal-pad"
                value={price2}
                onChangeText={setPrice2}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={calculate}
            >
                <Text style={styles.buttonText}>
                    Compare Prices
                </Text>
            </TouchableOpacity>

            <View style={styles.card}>
                <Text style={styles.result}>{result}</Text>
            </View>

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
        marginBottom: 5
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
        marginTop: 20
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    },

    card: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        marginTop: 20
    },

    result: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#23965C"
    }
};