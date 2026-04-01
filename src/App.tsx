import { useState } from 'react'
import { ThemeProvider } from 'styled-components'

import Sidebar from './Containers/Sidebar'
import Projetos from './Containers/Sidebar/Projetos'
import Sobre from './Containers/Sidebar/Sobre'
import EstiloGlobal, { Container } from './styles'
import temaLight from './themes/light'
import temadark from './themes/dark'

function App() {
  const [estaUsandoTemaDark, setEstaUsandoTemaDark] = useState(false)

  function trocaTema() {
    setEstaUsandoTemaDark(!estaUsandoTemaDark)
  }

  return (
    <ThemeProvider theme={estaUsandoTemaDark ? temadark : temaLight}>
      <EstiloGlobal />
      <Container>
        <Sidebar trocaTema={trocaTema} />
        <main>
          <Sobre />
          <Projetos />
        </main>
      </Container>
    </ThemeProvider>
  )
}

export default App
