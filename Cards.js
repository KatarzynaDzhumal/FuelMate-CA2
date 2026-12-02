import React, {useState, useEffect} from "react";
import {View, Text, TextInput, TouchableOpacity} from "react-native";

import{db, auth } from "./firebaseConfig";
import{collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

export default function Cards() {
    const [provider, setProvider] = useState("");
    const [cardType, setCardType] = useState("Loyalty Card");
    const [cardNumber, setCardNumber] = useState("");
    const [cards, setCards] = useState([]);
    const [message, setMessage] = useState("");

    const userId = auth.currentUser.uid;
    const cardsCollection = collection(db, "users", userId, "cards");

    const loadCards = async () => {
    try {
        const snapshot = await getDocs(cardsCollection);

        const savedCards = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
        }));

        setCards(savedCards);

    } catch (error) {
        setMessage(error.message);
    }
};

useEffect(() => {
    loadCards();
}, []);

const addCard = async () => {
    if (provider.trim() === "" || cardNumber.trim() === "") {
        setMessage("Please fill in all fields.");
        return;
    }

    try {
        await addDoc(cardsCollection, {
            provider: provider.trim(),
            cardType: cardType,
            cardNumber: cardNumber.trim()
        });

        setProvider("");
        setCardType("Loyalty Card");
        setCardNumber("");
        setMessage("Card added successfully!");
        loadCards();

    } catch (error) {
        setMessage(error.message);
    }
};

const deleteCard = async (id) => {
    try {
        await deleteDoc(doc(db, "users", userId, "cards", id));

        setMessage("Card deleted successfully!");
        loadCards();

    } catch (error) {
        setMessage(error.message);
    }
};

return (
    <View>

      <Text style={styles.heading}>Add a Card</Text>

      <Text>Card Provider</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. Circle K"
        value={provider}
        onChangeText={setProvider}
      />

      <Text>Card Type: {cardType}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCardType("Loyalty Card")}
      >
        <Text style={styles.buttonText}>Loyalty Card</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCardType("Fuel Card")}
      >
        <Text style={styles.buttonText}>Fuel Card</Text>
      </TouchableOpacity>

      <Text>Demo Card Reference</Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. DEMO1234"
        value={cardNumber}
        onChangeText={setCardNumber}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={addCard}
      >
        <Text style={styles.buttonText}>Save Card</Text>
      </TouchableOpacity>

      <Text style={styles.message}>{message}</Text>

      <Text style={styles.heading}>My Saved Cards</Text>

      {cards.map((card) => (
    <View key={card.id} style={styles.card}>
        <Text style={styles.cardTitle}>{card.provider}</Text>
        <Text>{card.cardType}</Text>
        <Text>Reference: {card.cardNumber}</Text>

        <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteCard(card.id)}
        >
            <Text style={styles.buttonText}>Delete Card</Text>
        </TouchableOpacity>

    </View>
))}

    </View>
  );
}

const styles = {

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 15,
    color: "#343A40"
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
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 10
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
    marginBottom: 15
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#23965C",
    marginBottom: 8
  },

  deleteButton: {
    backgroundColor: "#C0392B",
    padding: 10,
    borderRadius: 8,
    marginTop: 15
},

  message: {
    textAlign: "center",
    marginTop: 10
  }
};