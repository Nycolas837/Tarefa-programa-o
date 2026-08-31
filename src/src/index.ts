import { add, subtract, multiply, divide } from "mathjs";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(pergunta, resolve);
  });
}

async function calculadora(): Promise<void> {
  try {
    const primeiroTexto = await perguntar("Digite o primeiro número: ");
    const segundoTexto = await perguntar("Digite o segundo número: ");

    const primeiroNumero = Number(primeiroTexto);
    const segundoNumero = Number(segundoTexto);

    if (isNaN(primeiroNumero) || isNaN(segundoNumero)) {
      console.log("Erro: digite apenas números válidos.");
      rl.close();
      return;
    }

    console.log("\nEscolha uma operação:");
    console.log("1 - Soma");
    console.log("2 - Subtração");
    console.log("3 - Multiplicação");
    console.log("4 - Divisão");

    const opcao = await perguntar("Digite a opção: ");

    let resultado: number;

    switch (opcao) {
      case "1":
        resultado = add(primeiroNumero, segundoNumero);
        break;

      case "2":
        resultado = subtract(primeiroNumero, segundoNumero);
        break;

      case "3":
        resultado = multiply(primeiroNumero, segundoNumero);
        break;

      case "4":
        if (segundoNumero === 0) {
          console.log("Erro: não é possível dividir por zero.");
          rl.close();
          return;
        }

        resultado = divide(primeiroNumero, segundoNumero);
        break;

      default:
        console.log("Erro: opção inválida.");
        rl.close();
        return;
    }

    console.log(`\nResultado: ${resultado}`);

  } catch (erro) {
    console.log("Ocorreu um erro durante a execução.");
  } finally {
    rl.close();
  }
}

calculadora();
