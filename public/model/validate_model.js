import * as ort from "onnxruntime-node";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const modelPath = path.join(__dirname, "public", "model", "modelo_random_forest.onnx");

async function testModel() {
  try {
    console.log("🧠 Carregando modelo:", modelPath);
    const session = await ort.InferenceSession.create(modelPath);

    console.log("✅ Modelo carregado!");
    console.log("Entradas:", session.inputNames);
    console.log("Saídas:", session.outputNames);

    // Exemplo de input (ajuste conforme seu modelo)
    const input = new ort.Tensor("float32", new Float32Array([0.0, 943.2, 29.2, 12.7, 36.0, 0.6, 88.6]), [1, 7]);
    const feeds = { [session.inputNames[0]]: input };

    const results = await session.run(feeds);
    console.log("🧾 Resultado:", results);
  } catch (err) {
    console.error("❌ Erro ao validar modelo:", err);
  }
}

testModel();
