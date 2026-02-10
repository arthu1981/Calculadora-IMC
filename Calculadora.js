function calcularIMC() {
  // Entrada de dados
  let altura = parseFloat(document.getElementById("altura").value);
  let peso = parseFloat(document.getElementById("peso").value);

  // Validação
  if (!altura || !peso || altura <= 0 || peso <= 0) {
    alert("Por favor, preencha corretamente a altura e o peso!");
    return;
  }

  // Processamento - converter altura de cm para metros
  let alturaEmMetros = altura / 100;
  let valorIMC = (peso / (alturaEmMetros * alturaEmMetros)).toFixed(2);

  // Saída de dados
  let resultado = document.getElementById("resultado");
  resultado.classList.add("ativo");
  resultado.innerHTML = "O valor do IMC é: <strong>" + valorIMC + "</strong>";
}   

