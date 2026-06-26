import { createContext, useState } from "react";

export const EstoqueContext = createContext();

export function EstoqueProvider({ children }) {
  const [produtos, setProdutos] = useState([]);

  function adicionarProduto(produto) {
    setProdutos((old) => [...old, produto]);
  }

  function removerProduto(id) {
    setProdutos((old) => old.filter((produto) => produto.id !== id));
  }

  return (
    <EstoqueContext.Provider value={{ produtos, adicionarProduto, removerProduto }}>
      {children}
    </EstoqueContext.Provider>
  );
}
