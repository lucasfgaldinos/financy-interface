import { useEffect } from "react";
import { api } from "../services/api";

export const Dashboard = () => {
  useEffect(() => {
    const getTransactions = async () => {
      const response = await api.get("/transactions");

      console.log(response);
    };

    getTransactions();
  }, []);

  return (
    <main>
      <h1>Dashboard financeiro vai aqui</h1>
    </main>
  );
};
