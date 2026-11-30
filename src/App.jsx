import Sentencja from './Sentencja.jsx';
import ListaSentencji from './ListaSentencji.jsx';
import { sentencje } from './sentencje.js';

function App() {
  return (
    <main>
    <h1>Sentencje</h1>
    <Sentencja tekst="Strach zabija umysł." autor="Frank Herbert, Diuna" />
    <ListaSentencji lista={sentencje} />
    </main>
  );
}
export default App;
