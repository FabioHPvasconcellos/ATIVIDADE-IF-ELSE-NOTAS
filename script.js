document.getElementById("btnCalcular").addEventListener("click", function () {
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);
  const resultado = document.getElementById("resultado");

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    resultado.textContent = "Digite todas as notas corretamente!";
    resultado.style.color = "red";
    return;
  }

  const media = (n1 + n2 + n3) / 3;

  if (media >= 7) {
    resultado.textContent = "Média: " + media.toFixed(2) + " - Aprovado";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "Média: " + media.toFixed(2) + " - Reprovado";
    resultado.style.color = "red";
  }
});
