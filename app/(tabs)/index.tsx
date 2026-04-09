import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [bgColor, setBgColor] = useState("#6C63FF");

  const tambah = () => setCount(count + 1);

  const kurang = () => {
    if (count > 0) setCount(count - 1);
  };

  const gantiWarna = () => {
    const colors = ["#6C63FF", "#FF6B6B", "#4ECDC4", "#FFD93D", "#1A535C"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(random);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.card}>

        {/* TITLE */}
        <Text style={styles.title}>✨ Magic Dashboard</Text>

        {/* COUNTER */}
        <Text style={styles.counter}>{count}</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.btnMinus} onPress={kurang}>
            <Text style={styles.btnText}>-</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnPlus} onPress={tambah}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>

        {/* INPUT */}
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama kamu..."
          placeholderTextColor="#999"
          value={name}
          onChangeText={setName}
        />

        {/* GREETING */}
        <Text style={styles.greeting}>
          {name ? `Halo, ${name}! 👋` : "Halo, teman! 👋"}
        </Text>

        {/* BUTTON COLOR */}
        <TouchableOpacity style={styles.colorBtn} onPress={gantiWarna}>
          <Text style={styles.colorText}>Ganti Tema 🎨</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    elevation: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },

  counter: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#6C63FF",
  },

  row: {
    flexDirection: "row",
    marginVertical: 15,
  },

  btnMinus: {
    backgroundColor: "#FF6B6B",
    padding: 15,
    marginHorizontal: 10,
    borderRadius: 50,
    width: 60,
    alignItems: "center",
  },

  btnPlus: {
    backgroundColor: "#4ECDC4",
    padding: 15,
    marginHorizontal: 10,
    borderRadius: 50,
    width: 60,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },

  greeting: {
    fontSize: 18,
    marginTop: 15,
    color: "#333",
  },

  colorBtn: {
    backgroundColor: "#6C63FF",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
  },

  colorText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
