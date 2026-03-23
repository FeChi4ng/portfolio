import Sidebar from './Containers/Sidebar'
import Projetos from './Containers/Sidebar/Projetos'
import Sobre from './Containers/Sidebar/Sobre'
import EstiloGlobal, { Container } from './styles'
function App() {
  return (
    <>
      <EstiloGlobal />
      <Container>
        <Sidebar />
        <main>
          <Sobre />
          <Projetos />
        </main>
      </Container>
    </>
  )
}

export default App
