import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [bgColor, setBgColor] = useState("#f2f2f2");

  // fungsi tambah
  const tambah = () => {
    setCount(count + 1);
  };

  // fungsi kurang (tidak boleh minus)
  const kurang = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // ganti warna random
  const gantiWarna = () => {
    const colors = ["#f2f2f2", "#ffd6d6", "#d6ffd6", "#d6e0ff", "#fff0b3"];
    const random = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(random);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>

      {/* COUNTER */}
      <Text style={styles.title}>Counter</Text>
      <Text style={styles.counter}>{count}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={kurang}>
          <Text style={styles.textBtn}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={tambah}>
          <Text style={styles.textBtn}>+</Text>
        </TouchableOpacity>
      </View>

      {/* GREETING */}
      <Text style={styles.title}>Masukkan Nama</Text>
      <TextInput
        style={styles.input}
        placeholder="Ketik nama..."
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.greeting}>
        Halo, {name ? name : "..."}!
      </Text>

      {/* GANTI WARNA */}
      <TouchableOpacity style={styles.colorBtn} onPress={gantiWarna}>
        <Text style={styles.textBtn}>Ganti Warna</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    marginTop: 20,
    fontWeight: "bold",
  },
  counter: {
    fontSize: 50,
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },
  textBtn: {
    color: "white",
    fontSize: 20,
  },
  input: {
    borderWidth: 1,
    width: 200,
    padding: 10,
    marginTop: 10,
    borderRadius: 10,
  },
  greeting: {
    fontSize: 18,
    marginTop: 10,
  },
  colorBtn: {
    backgroundColor: "#2196F3",
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
  },
});
