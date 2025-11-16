import onnxruntime as ort
import numpy as np
import onnx

# 1️⃣ Verificar se o modelo é válido estruturalmente
onnx_model = onnx.load("public/model/modelo_random_forest.onnx")
onnx.checker.check_model(onnx_model)
print("✅ Estrutura do modelo ONNX válida!")

# 2️⃣ Testar execução com dados falsos
session = ort.InferenceSession("public/model/modelo_random_forest.onnx")

# Mostrar informações sobre entradas
print("Entradas:", [i.name for i in session.get_inputs()])
print("Saídas:", [o.name for o in session.get_outputs()])

# 3️⃣ Gerar um input fictício (mesmo número de features)
X = np.array([[0.0, 943.2, 29.2, 12.7, 36.0, 0.6, 88.6]], dtype=np.float32)

# 4️⃣ Executar predição
input_name = session.get_inputs()[0].name
output = session.run(None, {input_name: X})
print("🧾 Resultado:", output)
