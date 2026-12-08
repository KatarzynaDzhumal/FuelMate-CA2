import React, {useState, useEffect} from "react";
import {View, Text, TextInput, TouchableOpacity} from "react-native";

import {db, auth} from "./firebaseConfig";
import {collection, addDoc, getDocs} from "firebase/firestore";

export default function Spending() {

    const [station, setStation] = useState("");
    const [amount, setAmount] = useState("");
    const [spending, setSpending] = useState([]);
    const [message, setMessage] = useState("");

    const userId = auth.currentUser.uid;

    const spendingCollection = collection(
        db, "users", userId, "spending"
    );

    const loadSpending = async () => {
        try {
            const snapshot = await getDocs(spendingCollection);

            const savedSpending = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data()
            }));

            setSpending(savedSpending);

        } catch (error) {
            setMessage(error.message);
        }
    };

    useEffect(() => {
        loadSpending();
    }, []);

    const addSpending = async () => {

        if (station.trim() === "" || amount.trim() === "" ||
            !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            setMessage("Please enter valid details.");
            return;
        }

        try {
            await addDoc(spendingCollection, {
                station: station.trim(),
                amount: Number(amount),
                date: new Date().toLocaleDateString("en-IE")
            });

            setStation("");
            setAmount("");
            setMessage("Spending saved successfully!");
            loadSpending();

        } catch (error) {
            setMessage(error.message);
        }
    };

    const total = spending.reduce(
        (sum, item) => sum + item.amount, 0
    );

    return (
        <View>

            <Text style={styles.heading}>Fuel Spending</Text>

            <Text>Petrol Station</Text>

            <TextInput
                style={styles.input}
                placeholder="e.g. Maxol"
                value={station}
                onChangeText={setStation}
            />

            <Text>Amount Spent (€)</Text>

            <TextInput
                style={styles.input}
                placeholder="e.g. 50"
                keyboardType="decimal-pad"
                value={amount}
                onChangeText={setAmount}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={addSpending}
            >
                <Text style={styles.buttonText}>
                    Save Spending
                </Text>
            </TouchableOpacity>

            <Text>{message}</Text>

            <View style={styles.card}>
                <Text>Total Fuel Spending</Text>

                <Text style={styles.total}>
                    €{total.toFixed(2)}
                </Text>
            </View>

            <Text style={styles.heading}>Spending History</Text>

            {spending.map((item) => (
                <View key={item.id} style={styles.card}>
                    <Text style={styles.cardTitle}>
                        {item.station}
                    </Text>

                    <Text>Amount: €{item.amount.toFixed(2)}</Text>
                    <Text>Date: {item.date}</Text>
                </View>
            ))}

        </View>
    );
}

const styles = {

    heading: {
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 15,
        marginBottom: 15,
        color: "#343A40"
    },

    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#CCCCCC",
        padding: 12,
        borderRadius: 8,
        marginTop: 5,
        marginBottom: 15
    },

    button: {
        backgroundColor: "#23965C",
        padding: 12,
        borderRadius: 8,
        marginBottom: 15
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
        borderWidth: 1,
        borderColor: "#D9E1DC",
        marginTop: 15
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#23965C"
    },

    total: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#23965C",
        marginTop: 10
    }
};