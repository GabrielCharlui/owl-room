// components/QueimadasPredictor.tsx
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Button, Text, TextInput, View } from "react-native";

type ScalerInfo = {
  mean: number[];
  scale: number[];
  n_features: number;
};

export default function QueimadasPredictor() {
  const [session, setSession] = useState<any>(null);
  const [scaler, setScaler] = useState<ScalerInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<any>(null);

  // Entradas padrão (chuva, pressão, temperatura, orvalho, umidade, vento, sol)
  const [inputs, setInputs] = useState<string[]>([
    "0.0", "943.2", "29.2", "12.7", "36.0", "0.6", "88.6",
  ]);

  // 🔹 Carregar modelo e scaler quando o componente monta
  useEffect(() => {
    async function load() {
      try {
        console.log("🔄 Carregando modelo e scaler...");

        // ✅ Importa dinamicamente o onnxruntime-web (corrige o bug do import.meta)
        const ort = await import("onnxruntime-web");
        //const ort = await import("onnxruntime-node");
        //const ort = require('onnxruntime-node');


        const scalerResp = await fetch("/model/scaler_info.json");
        if (!scalerResp.ok) throw new Error("Erro ao carregar scaler_info.json");
        const scalerJson = await scalerResp.json();
        setScaler(scalerJson);

        const modelResp = await fetch("/model/modelo_random_forest.onnx");
        if (!modelResp.ok) throw new Error("Erro ao carregar modelo_random_forest.onnx");
        const arrayBuffer = await modelResp.arrayBuffer();

        // Cria sessão ONNX com provider wasm
        const session = await ort.InferenceSession.create(arrayBuffer, {
          executionProviders: ["wasm"],
        });
        setSession(session);

        console.log("✅ Modelo ONNX carregado!");
        console.log("Entradas do modelo:", session.inputNames);
      } catch (err) {
        console.error("❌ Erro ao carregar modelo/scaler:", err);
        alert("Erro ao carregar modelo. Veja o console.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  // 🔹 Escalonar dados com base no scaler salvo
  function scaleFeatures(featureNums: number[]) {
    if (!scaler) throw new Error("Scaler não carregado");
    if (featureNums.length !== scaler.n_features) {
      throw new Error(
        `Esperado ${scaler.n_features} features, recebido ${featureNums.length}`
      );
    }
    return featureNums.map((f, i) => (f - scaler.mean[i]) / scaler.scale[i]);
  }

  // 🔹 Executar predição
  async function handlePredict() {
    if (!session) return alert("Modelo ainda não carregado");

    try {
      const ort = await import("onnxruntime-web"); // garante uso local
      const nums = inputs.map((s) => Number(s));
      if (nums.some((n) => Number.isNaN(n))) {
        return alert("Insira apenas números válidos");
      }

      const scaled = scaleFeatures(nums);
      const inputTensor = new ort.Tensor("float32", Float32Array.from(scaled), [1, scaled.length]);

      const inputName = session.inputNames?.[0] ?? "input";
      const feeds: Record<string, any> = { [inputName]: inputTensor };

      console.log("🚀 Executando predição...");
      const output = await session.run(feeds);
      console.log("🧾 Saída do modelo:", output);

      const labelTensor = output["label"] ?? Object.values(output)[0];
      const probTensor = output["probabilities"] ?? Object.values(output)[1];

      const label = labelTensor ? Number(labelTensor.data[0]) : null;
      const probabilities = probTensor ? Array.from(probTensor.data as Float32Array) : null;

      setResult({
        label,
        probabilities,
        probabilidade_queimada: probabilities ? probabilities[1] : null,
        raw: nums,
        scaled,
      });
    } catch (err) {
      console.error("Erro na predição:", err);
      alert("Erro ao executar a predição. Veja o console.");
    }
  }

  if (loading) {
    return (
      <View style={{ padding: 20, pointerEvents: "auto" }}>
        <ActivityIndicator />
        <Text>Carregando modelo...</Text>
      </View>
    );
  }

  // 🔹 Interface
  return (
    <View style={{ padding: 16, pointerEvents: "auto" }}>
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>🔥 Previsão de Queimadas</Text>

      {[
        "Chuva (mm)",
        "Pressão (mB)",
        "Temperatura (°C)",
        "Ponto de Orvalho (°C)",
        "Umidade (%)",
        "Vento (m/s)",
        "Radiação (Kj/m²)",
      ].map((label, idx) => (
        <View key={idx} style={{ marginBottom: 8, pointerEvents: "auto" }}>
          <Text>{label}</Text>
          <TextInput
            value={inputs[idx]}
            onChangeText={(t) => {
              const copy = [...inputs];
              copy[idx] = t;
              setInputs(copy);
            }}
            keyboardType="numeric"
            style={{ borderWidth: 1, padding: 6 }}
          />
        </View>
      ))}

      <Button title="Prever" onPress={handlePredict} />

      {result && (
        <View style={{ marginTop: 16 }}>
          <Text>
            Classe: {result.label === 1 ? "🔥 QUEIMADA" : "✅ NÃO QUEIMADA"} ({result.label})
          </Text>
          <Text>
            Probabilidade de Queimada:{" "}
            {result.probabilidade_queimada !== null
              ? (result.probabilidade_queimada * 100).toFixed(2) + "%"
              : "—"}
          </Text>
          <Text>
            Probabilidades:{" "}
            {result.probabilities
              ? `[${result.probabilities.map((p: number) => p.toFixed(4)).join(", ")}]`
              : "—"}
          </Text>
        </View>
      )}
    </View>
  );
}
