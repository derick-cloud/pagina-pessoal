// ===== Exercícios de lógica em JavaScript =====
// Arquivo só de estudo: ele NÃO é carregado pelo index.html.
// Para executar, use no terminal:  node exercicios.js

const nome = "derick";
let num1 = 3 ;
let num2 = 6;
let result;
let ativo = true;

//result = num1 + num2;
result = num1 - num2;
//result = num1 * num2;
//result = num1 / num2;
//result = num1 % num2;

// nome = "lucas";   → TypeError: Assignment to constant variable. (const não pode mudar)
console.log(`O resultado de 3 - 6 = ${result}`);
 
if(result > 0){
    console.log("O resultado e positivo");
}
else  if(result < 0){
    console.log("O resultado e negativo");
}
else{
    console.log("o Resultado e 0");
}

// === vs == (comparação)
console.log(5 == "5");    // true  ← converte o tipo (perigoso)
console.log(5 === "5");   // false ← valor E tipo (use este)

// Lógicos: && (E) e || (OU)
console.log(result < 0 && ativo);    // true  → as DUAS são verdadeiras
console.log(result > 0 || ativo);    // true  → basta UMA ser verdadeira