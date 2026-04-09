import React, { useState } from "react";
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
  const [bgColor, setBgColor] = useState("#F8E8EE");

  const tambah = () => setCount(count + 1);

  const kurang = () => {
    if (count > 0) setCount(count - 1);
  };

  const gantiWarna = () => {
    const colors = ["#F8E8EE", "#E3DFFD", "#EAF6F6", "#FFF4E0", "#FDE2E4"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(random);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.card}>

        {/* TITLE */}
        <Text style={styles.title}>Magic Dashboard</Text>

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
          placeholder="Masukkan nama..."
          placeholderTextColor="#999"
          value={name}
          onChangeText={(text) => setName(text)}
        />

        {/* GREETING */}
        <Text style={styles.greeting}>
          {name ? `Halo, ${name}` : "Halo"}
        </Text>

        {/* BUTTON */}
        <TouchableOpacity style={styles.colorBtn} onPress={gantiWarna}>
          <Text style={styles.colorText}>Ganti Tema</Text>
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
    elevation: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 15,
    color: "#444",
  },

  counter: {
    fontSize: 55,
    fontWeight: "bold",
    color: "#D16BA5",
  },

  row: {
    flexDirection: "row",
    marginVertical: 15,
  },

  btnMinus: {
    backgroundColor: "#F8C8DC",
    padding: 14,
    marginHorizontal: 10,
    borderRadius: 50,
    width: 55,
    alignItems: "center",
  },

  btnPlus: {
    backgroundColor: "#D16BA5",
    padding: 14,
    marginHorizontal: 10,
    borderRadius: 50,
    width: 55,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#eee",
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: "#fafafa",
  },

  greeting: {
    fontSize: 16,
    marginTop: 15,
    color: "#555",
  },

  colorBtn: {
    backgroundColor: "#D16BA5",
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
  },

  colorText: {
    color: "#fff",
    fontWeight: "600",
  },
}); 
