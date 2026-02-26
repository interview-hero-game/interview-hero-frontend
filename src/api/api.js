import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  timeout: 120000,
});

export const startGame = async () => {
  const { data } = await api.post("/start-game");
  return data;
};

export const processAnswer = async (sessionId, transcript) => {
  const { data } = await api.post("/process-answer", {
    session_id: sessionId,
    answer: transcript,
  });
  return data;
};
