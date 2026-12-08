import React from "react";
import {View, Text, TouchableOpacity} from "react-native";

import {auth} from "./firebaseConfig";
import {signOut} from "firebase/auth";

export default function Profile() {

    const logout = async () => {
        await signOut(auth);
    };

    return (
        <View>

            <Text style={styles.heading}>My Profile</Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>My Account</Text>

                <Text>Email Address:</Text>
                <Text>{auth.currentUser?.email}</Text>

                <Text style={styles.status}>
                    Account Status: Active
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>About FuelMate</Text>

                <Text>
                    FuelMate helps drivers manage their fuel cards,
                    track their spending and compare fuel prices
                    in one place.
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>App Information</Text>

                <Text>App Name: FuelMate Ireland</Text>
                <Text>Version: 1.0</Text>
                <Text>Membership: Free</Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={logout}
            >
                <Text style={styles.buttonText}>Log Out</Text>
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

    card: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#D9E1DC",
        marginBottom: 15
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#23965C",
        marginBottom: 10
    },

    status: {
        color: "#23965C",
        marginTop: 10
    },

    button: {
        backgroundColor: "#C0392B",
        padding: 12,
        borderRadius: 8,
        marginTop: 10
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    }
};