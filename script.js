let campoIdade;
let campoFantasia;
let campoAventura;

function setup() {
  createCanvas(800, 400);
  createElement("h2", "FELIPE");
  createSpan("Sua idade:");
  campoIdade = createInput("6");
  campoFantasia = createCheckbox("gosta doque?");
  campoAventura = createCheckbox("Gosta de filme sobre ?");
}
function draw() {
  background("grey");
  let idade = campoIdade.value();
  let gostaDeFantasia = campoFantasia.checked();
  let gostaDeAventura = campoAventura.checked();
  let recomendacao = geraRecomendacao(idade, gostaDeFantasia, gostaDeAventura);

  fill(color(6, 10, 15));
  textAlign(CENTER, CENTER);
  textSize(38);
  text(recomendacao, width / 2, height / 2);
}

function geraRecomendacao(idade, gostaDeFantasia, gostaDeAventura) {
 if (idade >= 10) {
    if (idade >= 14) {
      return "Felipe";
    } else {
      if (idade >= 12) {
        if(gostaDeFantasia || gostaDeAventura) {
          return "Github felipe";          
        } else{
         return "Programando com html e css";
        }
      } else {
        if (gostaDeFantasia) {
          return "Tele hackers";
        } else {
          return "0 sensi ";
        }
      }
    }
  } else {
    if (gostaDeFantasia) {
      return "999";
    } else {
      return "Suesa sem capa ";
    }
  }
}