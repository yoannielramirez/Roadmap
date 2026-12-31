const eventButton = document.getElementById("eventButton");
const eventInput = document.getElementById("eventInput");
const eventList = document.getElementById("eventList");
const selectEvent = document.getElementById("selectEvent");
const resultSection = document.getElementById("resultSection");
const gamesButton = document.getElementById("gamesButton");
const eventos = localStorage.setItem("eventos", "[]");
const guardados = localStorage.getItem("eventos");
const eventosGuardados = JSON.parse(guardados);

const players = localStorage.setItem("players", "[]");

const playersGuardados = JSON.parse(localStorage.getItem("players"));

const playerButton = document.getElementById("playerButton");
const playerInput = document.getElementById("playerInput");
const playerList = document.getElementById("playerList");
const playerCountry = document.getElementById("playerCountry");

function disabledPlayerInputs(estado) {
  playerInput.disabled = estado;
  playerButton.disabled = estado;
  playerCountry.disabled = estado;
  selectEvent.disabled = estado;
}

disabledPlayerInputs(true);

const addEvent = () => {
  let newEvent = document.createElement("li");
  let input = eventInput.value.trim();
  newEvent.textContent = input;
  newEvent.className = "eventItemList";

  if (eventosGuardados.some((e) => e == input)) {
    return;
  }
  eventosGuardados.push(input);
  eventList.appendChild(newEvent);
  localStorage.setItem("eventos", JSON.stringify(eventosGuardados));

  if (eventosGuardados.length != 0) {
    disabledPlayerInputs(false);
  }

  let deleteEventButton = document.createElement("button");
  deleteEventButton.textContent = "❌";
  newEvent.appendChild(deleteEventButton);

  let newOption = document.createElement("option");
  const text = newEvent.textContent.split("❌");
  newOption.text = text[0];
  selectEvent.appendChild(newOption);
  deleteEventButton.addEventListener("click", () => {
    const indiceEvento = eventosGuardados.findIndex((e) => e == input);
    eventosGuardados.splice(indiceEvento, 1);
    localStorage.setItem("eventos", JSON.stringify(eventosGuardados));
    newEvent.remove();
    newOption.remove();
  });
};

eventButton.addEventListener("click", addEvent);

const addPlayer = () => {
  let inputPlayer = playerInput.value;
  let inputCountry = playerCountry.value;

  inputPlayer = inputPlayer.trim();
  inputCountry = inputCountry.trim();

  if (inputPlayer.length == 0 || inputCountry.length == 0) {
    return;
  }

  if (eventosGuardados.every((e) => e != selectEvent.value)) {
    return;
  }

  let newPlayer = {
    competidorId: playersGuardados.length == 0 ? 0 : playersGuardados.length,
    nombre: inputPlayer,
    pais: inputCountry,
    evento: selectEvent.value,
  };

  playersGuardados.push(newPlayer);
  localStorage.setItem("players", JSON.stringify(playersGuardados));

  let newPlayerItem = document.createElement("li");
  newPlayerItem.textContent = `${newPlayer.nombre}-${newPlayer.pais}`;
  playerList.appendChild(newPlayerItem);

  let deletePlayerButton = document.createElement("button");
  deletePlayerButton.textContent = "❌";
  newPlayerItem.appendChild(deletePlayerButton);

  deletePlayerButton.addEventListener("click", () => {
    let nombre = newPlayerItem.textContent.split("-");

    let indiceplayer = playersGuardados.findIndex((e) => e.nombre == nombre[0]);
    playersGuardados.splice(indiceplayer, 1);
    localStorage.setItem("players", JSON.stringify(playersGuardados));
    newPlayerItem.remove();
  });

  if (playersGuardados.length >= 3) {
    gamesButton.disabled = false;
  }
};

playerButton.addEventListener("click", addPlayer);

const simularEventos = () => {
  let eventosSimulacion = JSON.parse(localStorage.getItem("eventos"));
  let playersSimulacion = JSON.parse(localStorage.getItem("players"));
  const EVENTOS = [];

  for (let i = 0; i < eventosSimulacion.length; i++) {
    EVENTOS[i] = [];
    for (let j = 0; j < playersSimulacion.length; j++) {
      if (playersSimulacion[j].evento == eventosSimulacion[i]) {
        EVENTOS[i].push(playersSimulacion[j]);
      }
    }
  }

  let h2Eventos = document.createElement("h2");
  h2Eventos.textContent = "Resultados de los juegos:";
  resultSection.appendChild(h2Eventos);

  const countries = playersGuardados.map((e) => e.pais);
  const countriesSet = new Set(countries);

  const countriesResult = [];
  const countriesList = Array.from(countriesSet);
  for (let i = 0; i < countriesList.length; i++) {
    countriesResult[i] = [0, 0, 0];
  }

  for (let i = 0; i < eventosSimulacion.length; i++) {
    let eventName = document.createElement("h3");
    eventName.textContent = eventosSimulacion[i];
    resultSection.appendChild(eventName);
    let resultList = document.createElement("ol");
    resultSection.appendChild(resultList);

    let menor = 1000000000;

    let counter = 0;
    while (EVENTOS[i].length > 0) {
      EVENTOS[i].forEach((e) => {
        if (e.competidorId < menor) {
          menor = e.competidorId;
        }
      });

      let ganador = EVENTOS[i].find((e) => e.competidorId == menor);
      let indicePais = countriesList.findIndex((e) => e == ganador.pais);

      switch (counter) {
        case 0:
          countriesResult[indicePais][0] = countriesResult[indicePais][0] + 1;
          break;
        case 1:
          countriesResult[indicePais][1] = countriesResult[indicePais][1] + 1;
          break;
        case 2:
          countriesResult[indicePais][2] = countriesResult[indicePais][2] + 1;
          break;
        default:
          break;
      }

      let ganadorIndex = EVENTOS[i].findIndex((e) => e.competidorId == menor);
      let jugador = document.createElement("li");
      jugador.textContent = `${ganador.nombre}-${ganador.pais}`;
      resultList.appendChild(jugador);

      EVENTOS[i].splice(ganadorIndex, 1);
      menor = 1000000000;
      counter++;
    }
  }
  let Ranking = document.createElement("h2");
  Ranking.textContent = "Ranking por paises:";
  resultSection.appendChild(Ranking);
  let rankingList = document.createElement("ol");
  resultSection.appendChild(rankingList);

  const countriesRanking = [];

  for (let i = 0; i < countriesList.length; i++) {
    let puntuacionPorMedallas = 0;
    let puntuacionTotal = 0;
    let counter = 3;
    for (let j = 0; j < countriesResult[i].length; j++) {
      puntuacionPorMedallas = countriesResult[i][j] * counter;

      puntuacionTotal += puntuacionPorMedallas;
      counter--;
    }

    countriesRanking[i] = {
      country: countriesList[i],
      ranking: puntuacionTotal,
    };
  }
  let aux = countriesRanking.map((e) => e);

  while (aux.length > 0) {
    let mayor = {
      country: "",
      ranking: 0,
    };
    let indice = 0;

    for (let i = 0; i < aux.length; i++) {
      if (aux[i].ranking >= mayor.ranking) {
        mayor = aux[i];
        indice = i;
      }
    }

    let countryWinner = countriesList.find((e) => e == mayor.country);

    let index = countriesList.findIndex((e) => e == countryWinner);

    let countryItemlist = document.createElement("li");

    countryItemlist.textContent = `${countryWinner} ->  
    Oro: ${countriesResult[index][0]}  
    Plata: ${countriesResult[index][1]}  
    Bronce: ${countriesResult[index][2]}`;

    rankingList.appendChild(countryItemlist);

    aux.splice(indice, 1);
  }
};
gamesButton.disabled = true;

gamesButton.addEventListener("click", simularEventos);
