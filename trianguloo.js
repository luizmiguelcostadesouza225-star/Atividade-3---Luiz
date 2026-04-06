function verificarTriangulo() {
    let inA = document.getElementById("inA");
    let inB = document.getElementById("inB");
    let inC = document.getElementById("inC");
  
    let outResultado = document.getElementById("outResultado");
    let outTipo = document.getElementById("outTipo");
  
    let a = Number(inA.value);
    let b = Number(inB.value);
    let c = Number(inC.value);
  
   
    if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      outResultado.textContent = "insira valores válidos e positivos para os lados.";
      outTipo.textContent = "";
      return;
    }
  
    
    if (a > b + c || b > a + c || c > a + b) {
      outResultado.textContent = "Não podem fazer um triângulo";
      outTipo.textContent = "";
    } else {
      outResultado.textContent = "Podem fazer um triângulo";
  
      if (a === b && b === c) {
        outTipo.textContent = "Tipo: Equilátero";
      } else if (a === b || a === c || b === c) {
        outTipo.textContent = "Tipo: Isósceles";
      } else {
        outTipo.textContent = "Tipo: Escaleno";
      }
    }
  }
  
  let verificar = document.getElementById("verificar");
  verificar.addEventListener("click", verificarTriangulo);
  