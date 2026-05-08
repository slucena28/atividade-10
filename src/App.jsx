import CardProduto from "./components/CardProduto";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
      }}
    >
      <CardProduto
        nome="Notebook Gamer"
        preco="R$ 4.999,90"
        adicionado={true}
      />
    </div>
  );
}

export default App;
