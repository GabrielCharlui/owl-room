import React, { useEffect, useState } from "react";
import { Button, Picker, ScrollView, Text, TextInput, View } from "react-native";

export default function QueimadasPredictorMock() {
  const [loading, setLoading] = useState(false); // modelo não vai carregar
  const [result, setResult] = useState<any>(null);

  const cities = [
  "Ariranha", "Barretos", "Bebedouro", "Catanduva", "Jales", "José Bonifácio", "Lins",
  "Mirassol", "Monte Aprazível", "Nhandeara", "Nova Granada", "Presidente Prudente", "Votuporanga"
];

  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  // Entradas padrão (chuva, pressão, temperatura, orvalho, umidade, vento, radiação)
  const [inputs, setInputs] = useState<string[]>([
    "2.3", "961", "26.9", "12.7", "72", "1.9", "88.6",
  ]);

  // Mock: atualizar inputs ao trocar cidade (simulação)
  useEffect(() => {
    if (selectedCity) {
      const mockData = [2.3, 961, 26.9, 12.7, 72, 1.9, 88.6];
      setInputs(mockData.map(String));
      setResult(null);
    }
  }, [selectedCity]);

  // Mock: predição sempre "Sem Risco de Queimada"
  const handlePredict = () => {
    setResult({
      label: 0,
      probabilidade_queimada: 0,
      probabilities: [1, 0],
    });
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>🔥 Previsão de Queimadas</Text>

      <Text style={{ marginBottom: 4 }}>Selecione a cidade:</Text>
      <Picker selectedValue={selectedCity} onValueChange={(val) => setSelectedCity(val)}>
        <Picker.Item label="-- Selecione --" value={null} />
        {cities.map((city) => (
          <Picker.Item key={city} label={city} value={city} />
        ))}
      </Picker>

      {/* Só mostrar os inputs se uma cidade foi selecionada */}
      {selectedCity && (
        <>
          {[
            "Chuva (mm)",
            "Pressão (mB)",
            "Temperatura (°C)",
            "Ponto de Orvalho (°C)",
            "Umidade (%)",
            "Vento (m/s)",
            "Radiação (Kj/m²)",
          ].map((label, idx) => (
            <View key={idx} style={{ marginBottom: 8 }}>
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
        </>
      )}

      {result && (
        <View style={{ marginTop: 16 }}>
          <Text>Classe: ✅ Sem Risco de Queimada ({result.label})</Text>
          <Text>
            Probabilidade de Queimada: {(result.probabilidade_queimada * 100).toFixed(2)}%
          </Text>
          <Text>
            Probabilidades: [{result.probabilities.map((p: number) => p.toFixed(2)).join(", ")}]
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
