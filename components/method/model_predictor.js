import * as ort from 'onnxruntime-web';

// Carrega o modelo
const session = await ort.InferenceSession.create('/assets/modelo.onnx');

// Faz a previsão
const input = new ort.Tensor('float32', new Float32Array([0.0, 943.2, 29.2, 12.7, 36.0, 0.6, 88.6]), [1, 7]);
const output = await session.run({ input });
console.log(output);
