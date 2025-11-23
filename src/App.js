import React from "react";

export default function App() {
  //Criar a função assincrona para adicionar usuário

  const addUser = async () => {
    try {
      const response = await fetch("http://localhost:3000/users", {
        method: "POST", // Metodo PPOS para inserção
        headers: { "Content-Type": "application/json" }, //corpo Jason
        body: JSON.stringify({ name: "Rodolfo", email: "rodolfo@gmail.com" }),
      });

      const data = await response.json(); //receber o usuário com id
      console.log("Usuário criado:", data);
    } catch (error) {
      console.error("Erro ao adicionar!");
    }
  };
  return <button onClick={addUser}>Inserir</button>;
}
