import { useState } from "react";
import "./App.css";

function App() {
    const [name, setName] = useState("");
    const [score1, setScore1] = useState("");
    const [score2, setScore2] = useState("");
    const [score3, setScore3] = useState("");
    const [score4, setScore4] = useState("");
    const [grade, setGrade] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [situation, setSituation] = useState("");

    function validateData() {
        if (
            name.trim() === "" ||
            score1 === "" ||
            score2 === "" ||
            score3 === "" ||
            score4 === ""
        ) {
            setGrade(null);
            setErrorMessage("Preencha toods os campos.");
            return false;
        } else if (
            score1 < 0 ||
            score1 > 10 ||
            score2 < 0 ||
            score2 > 10 ||
            score3 < 0 ||
            score3 > 10 ||
            score4 < 0 ||
            score4 > 10
        ) {
            setGrade(null);
            setErrorMessage("Digite notas entre 0 e 10.");
            return false;
        }
        setErrorMessage("");
        2;
        return true;
    }

    function calcGrade(event) {
        event.preventDefault();

        if (!validateData()) return;

        const scoreNumber1 = Number(score1);
        const scoreNumber2 = Number(score2);
        const scoreNumber3 = Number(score3);
        const scoreNumber4 = Number(score4);

        const finalGrade =
            (scoreNumber1 + scoreNumber2 + scoreNumber3 + scoreNumber4) / 4;

        setGrade(finalGrade);
        finalSituation(finalGrade);
    }

    function finalSituation(grade) {
        if (grade >= 7) {
            setSituation("Aprovado!");
        } else if (grade <= 6.9 && grade >= 5) {
            setSituation("Recuperação.");
        } else if (grade < 5) {
            setSituation("Reprovado.");
        }
    }

    function getSituationClass() {
        if (situation === "Aprovado!") {
            return "approved";
        } else if (situation === "Recuperação.") {
            return "recovery";
        } else if (situation === "Reprovado.") {
            return "failed";
        }
        return "";
    }

    function cleanData() {
      setName("");
      setScore1("");
      setScore2("");
      setScore3("");
      setScore4("");
      setGrade(null);
      setSituation("");
    }

    return (
        <main>
          <h1>Calculo de média</h1>
            <form onSubmit={calcGrade}>
                <input
                    value={name}
                    placeholder="Digite o nome do aluno..."
                    type="text"
                    id="name"
                    onChange={(event) => setName(event.target.value)}
                />
                <input
                    value={score1}
                    placeholder="Digite a primeira nota..."
                    type="number"
                    id="score1"
                    onChange={(event) => setScore1(event.target.value)}
                />
                <input
                    value={score2}
                    placeholder="Digite a segunda nota..."
                    type="number"
                    id="score2"
                    onChange={(event) => setScore2(event.target.value)}
                />
                <input
                    value={score3}
                    placeholder="Digite a terceira nota..."
                    type="number"
                    id="score3"
                    onChange={(event) => setScore3(event.target.value)}
                />
                <input
                    value={score4}
                    placeholder="Digite a quarta nota..."
                    type="number"
                    id="score4"
                    onChange={(event) => setScore4(event.target.value)}
                />
                <button type="submit">Calcular média</button>
            </form>
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            {grade !== null && (
                <section>
                    <h2>
                        A média do aluno {name} foi: {grade.toFixed(1)}
                    </h2>
                    <h3 className={getSituationClass()}>Situação: {situation}</h3>
                    <button onClick={cleanData} className="clean-button">Limpar</button>
                </section>
            )}
        </main>
    );
}

export default App;
