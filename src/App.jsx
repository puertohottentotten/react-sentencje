import Sentencja from './Sentencja.jsx';
import ListaSentencji from './ListaSentencji.jsx';
import { sentencje } from './sentencje.js';
import Formularz from './Formularz.jsx';

function App() {
  return (
    <main>
    <h1>Sentencje</h1>
    <Sentencja tekst="Strach zabija umysł." autor="Frank Herbert, Diuna" />
    <Formularz />
    <ListaSentencji lista={sentencje} />
    </main>
  );
}
export default App;
