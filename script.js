const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
      enunciado: "Será que os oceanos vão conseguir se recuperar das mudanças climáticas, ou vamos chegar a um ponto onde não tem mais volta?",
      alternativas: ["Talvez, com esforços massivos de restauração e tecnologias novas, a natureza consiga se regenerar.", "E se, no futuro, a destruição for tão intensa que nunca mais veremos os oceanos como antes"],
    },
    {
      enunciado: "Com o aumento do nível do mar, será que as cidades costeiras vão ser engolidas pela água em algumas décadas?",
      alternativas: ["alvez a tecnologia consiga criar barreiras e soluções, como cidades flutuantes ou novas formas de construção.", "Ou será que a pressão para realocar milhões de pessoas vai ser impossível de resolver de forma justa e eficaz?"],
    },
    {
      enunciado: "Será que a tecnologia vai conseguir limpar os oceanos de toda a poluição plástica que a gente jogou lá ao longo dos anos?",
      alternativas: ["Existem projetos incríveis sendo feitos, quem sabe uma solução eficiente em breve pode mudar tudo.", "Mas e se, por mais que a tecnologia evolua, o dano já for irreparável e os plásticos continuarem se acumulando?"],
    },
    {
      enunciado: "Os oceanos são tão vastos, mas como será possível explorar tudo isso sem prejudicar ainda mais a vida marinha?",
      alternativas: ["Alternativa 1", "Alternativa 2"],
    },
    {
      enunciado: "Com tantas espécies em risco de extinção, como a mudança nas correntes oceânicas vai impactar o clima do planeta",
      alternativas: ["Se conseguirmos reduzir as emissões e proteger as áreas mais vulneráveis, ainda podemos reverter algumas dessas mudanças.", "Ou será que, com o tempo, as correntes oceânicas vão mudar de tal forma que o clima global se tornará imprevisível e incontrolável?"],
    }
  ];
  let atual = 0;
  let perguntaAtual;
  function mostraPergunta(){
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  }
  mostraPergunta()
