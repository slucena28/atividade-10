import styled from "styled-components";

const Card = styled.div`
  width: 300px;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #ddd;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  background-color: #fff;
  text-align: center;
`;

const NomeProduto = styled.h2`
  font-size: 22px;
  color: #333;
`;

const Preco = styled.p`
  font-size: 18px;
  color: #666;
  margin: 10px 0;
`;

const Botao = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 16px;
  transition: 0.3s;

  background-color: ${(props) =>
    props.adicionado ? "#198754" : "#6c757d"};

  &:hover {
    opacity: 0.9;
  }
`;

function CardProduto({ nome, preco, adicionado }) {
  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>{preco}</Preco>

      <Botao adicionado={adicionado}>
        {adicionado ? "Adicionado" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  );
}

export default CardProduto;
