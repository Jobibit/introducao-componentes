import Header from "./components/Header";
import Card from "./components/Card";
import Button from "./components/Button";
import Container from "./components/Container";

function App() {
  return (
    <div>
      <Header
        titulo="Programação Web II"
        subtitulo="Aprendendo Componentes React"
      />

      <Container>
        <Card
          nome="React"
          descricao="Biblioteca JavaScript para criar interfaces"
        />

        <Card
          nome="Props"
          descricao="Permitem passar dados entre componentes"
        />

        <Button texto="Clique aqui" />
      </Container>
    </div>
  );
}

export default App;