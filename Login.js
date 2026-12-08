import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

import { auth } from "./firebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    const register = async () => {
        try {
            await createUserWithEmailAndPassword(auth, email.trim(), password);
            setMessage("Account has been created successfully!");
        } catch (error) {
            setMessage(error.message);
        }
    };
    const login = async () => {
        try {
            await signInWithEmailAndPassword(auth, email.trim(), password);
            setMessage("Login successful!");
        } catch (error) {
            setMessage(error.message);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>FuelMate Ireland</Text>
            <Text style={styles.subtitle}>Your fuel. Your cards. One place.</Text>
            <Text style={styles.heading}>Welcome To FuelMate</Text>

            <Text>Email Adddress</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <Text>Password</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={login}>
                <Text style={styles.buttononText}>Log In</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={register}>
                <Text style={styles.buttononText}>Register</Text>
            </TouchableOpacity>

            <Text style={styles.message}>{message}</Text>

        </View>
    );
}

const styles = {
    container: {
        flex: 1,
        padding: 25,
        justifyContent: "center",
        backgroundColor: "#F4F7F5"
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#23965C",
        textAlign: "center"
    },

    subtitle: {
        textAlign: "center",
        marginBottom: 28
    },

    heading: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 30
    },

    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#CCCCCC",
        padding: 12,
        borderRadius: 8,
        marginBottom: 15,
        marginTop: 5
    },

    button: {
        backgroundColor: "#23965C",
        padding: 15,
        borderRadius: 8,
        marginBottom: 10
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
    },

    message: {
        textAlign: "center",
        marginTop: 10
    }
};