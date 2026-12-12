console.log(`do not look to deeply into this, it will ruin the magic`);

let intention;
intention = document.getElementById("intentionInput").value;
const hex0 = document.getElementById("hex0");
const hex1 = document.getElementById("hex1");
const hex2 = document.getElementById("hex2");
const hex3 = document.getElementById("hex3");
const hex4 = document.getElementById("hex4");
const hex5 = document.getElementById("hex5");
const oldHex0 = document.getElementById("oldHex0");
const oldHex1 = document.getElementById("oldHex1");
const oldHex2 = document.getElementById("oldHex2");
const oldHex3 = document.getElementById("oldHex3");
const oldHex4 = document.getElementById("oldHex4");
const oldHex5 = document.getElementById("oldHex5");
const newHex0 = document.getElementById("newHex0");
const newHex1 = document.getElementById("newHex1");
const newHex2 = document.getElementById("newHex2");
const newHex3 = document.getElementById("newHex3");
const newHex4 = document.getElementById("newHex4");
const newHex5 = document.getElementById("newHex5");
const oldTitle = document.getElementById("oldTitle");
const newTitle = document.getElementById("newTitle");
const coinImages = document.getElementById("coinImages");
const images = [];
const divinationStatement = document.getElementById("divinationStatement")
document.getElementById("subButton").onclick = function() {
  console.log(`your intention/question is: ${intention}`);
  let coinCasts = [0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 6; i++) {
    cast = 0;
    for (let i2 = 0; i2 < 3; i2++) {
      let randomNum = Math.random();
      if (randomNum >= .5) {
        cast += 3;
        images.push(`<img src="img/heads.png" alt="HEADS">`);
      } else {
        cast += 2;
        images.push(`<img src="img/tails.png" alt="TAILS">`);
      }
    }
    coinCasts[i] = cast;
    coinImages.innerHTML = images.join('');
    console.log(`your ${i + 1} number is ${coinCasts[i]}`);
  }
    hexElements = [];
    oldHex = [];
    newHexElement = [];
    oldHexElement = []
    newHex = [];
    heaven = [7,7,7,7,7,7];
    coinCasts.forEach(divinate);
    coinCasts.forEach(divinate2);
    coinCasts.forEach(translate2Past);
    coinCasts.forEach(translate2Future);
    newHexElement.forEach(divinate3);
    oldTitle.textContent = findHexName(oldHexElement);
    newTitle.textContent = findHexName(newHexElement);

    function divinate(element) {
      if (element === 6) {
        hexElements.push("---x--- 六 (old yin)");
      } else if (element === 7) {
        hexElements.push("------- 七 (young yang)");
      } else if (element === 8) {
        hexElements.push("--- --- 八 (young yin)");
      } else {
        hexElements.push("---0--- 九 (old yang)");
      }
    }
    function divinate2(element) {
      if (element === 6) {
        oldHex.push("--- ---");
      } else if (element === 7) {
        oldHex.push("-------");
      } else if (element === 8) {
        oldHex.push("--- ---");
      } else {
        oldHex.push("-------");
      }
    }
    function translate2Past(element){
      if (element === 6) {
        oldHexElement.push(8);
      } else if (element === 7) {
        oldHexElement.push(7);
      } else if (element === 8) {
        oldHexElement.push(8);
      } else {
        oldHexElement.push(7);
      }    }
    function translate2Future(element){
      if (element === 6) {
        newHexElement.push(7);
      } else if (element === 7) {
        newHexElement.push(7);
      } else if (element === 8) {
        newHexElement.push(8);
      } else {
        newHexElement.push(8);
      }    }
    function divinate3(element) {
       if (element === 7) {
        newHex.push("-------");
      } else if (element === 8) {
        newHex.push("--- ---");
      }}
  //7=WHOLE 8=BROKEN HEXAGRAM BUILT BOTTOM UP
    function findHexName(array) {
      if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 7, 7, 7])) {
        return "HEAVEN"
      } else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 8, 8, 8])) {
        return "EARTH"
      }
      else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 8, 7, 8])) {
        return "DIFFICULTY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 8, 7, 8])) {
        return "WAITING"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 8, 8, 8])) {
        return "THE ARMY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 8, 7, 7])) {
        return "NURTURANCE BY THE SMALL"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 8, 8, 8])) {
        return "TRANQUILITY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 7, 7, 7])) {
        return "SAMENESS WITH PEOPLE"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 8, 8, 8])) {
        return "HUMILITY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 7, 7, 8])) {
        return "FOLLOWING"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 8, 8, 8])) {
        return "OVERSEEING"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 7, 8, 7])) {
        return "BITING THROUGH"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 8, 8, 7])) {
        return "STRIPPING AWAY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 7, 7, 7])) {
        return "FIDELITY (NO ERROR)"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 8, 8, 7])) {
        return "LOWER JAW (NOURISHMENT)"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 8, 7, 8])) {
        return "MASTERING PITFALLS"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 7, 7, 8])) {
        return "SENSITIVITY"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 7, 7, 7])) {
        return "WITHDRAWAL"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 7, 8, 7])) {
        return "ADVANCE"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 8, 7, 7])) {
        return "PEOPLE IN THE HOME"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 8, 7, 8])) {
        return "HALTING (TROUBLE)"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 8, 8, 7])) {
        return "REDUCTION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 7, 7, 8])) {
        return "PARTING"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 7, 7, 8])) {
        return "GATHERING"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 7, 7, 8])) {
        return "EXHAUSTION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 7, 7, 8])) {
        return "REVOLUTION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 7, 8, 8])) {
        return "THUNDER"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 8, 7, 7])) {
        return "GRADUAL PROCESS"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 7, 8, 8])) {
        return "RICHNESS"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 8, 7, 7])) {
        return "WIND"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 8, 7, 7])) {
        return "DISPERSAL"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 8, 7, 7])) {
        return "FAITHFULNESS IN CENTER"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 8, 7, 8])) {
        return "SETTLED"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 8, 8, 7])) {
        return "DARKNESS"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 7, 7, 7])) {
        return "CONTENTION"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 8, 7, 8])) {
        return "ACCORD"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 7, 7, 7])) {
        return "TREADING"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 7, 7, 7])) {
        return "OBSTRUCTION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 7, 8, 7])) {
        return "GREAT POSSESSION"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 7, 8, 8])) {
        return "JOY"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 8, 8, 7])) {
        return "DEGENERATION"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 8, 8, 7, 7])) {
        return "OBSERVATION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 8, 8, 7])) {
        return "ADORNMENT"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 8, 8, 8])) {
        return "RETURN"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 8, 8, 7])) {
        return "NURTURANCE OF THE GREAT"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 7, 7, 8])) {
        return "EXCESS OF THE GREAT"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 7, 8, 7])) {
        return "FIRE"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 7, 8, 8])) {
        return "CONSTANCY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 7, 7, 8, 8])) {
        return "GREAT POWER"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 7, 8, 8, 8])) {
        return "CONCEALMENT OF ILLUMINATION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 7, 8, 7])) {
        return "DISHARMONY"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 7, 8, 8])) {
        return "LIBERATION"
      }else if (JSON.stringify(array) === JSON.stringify([7, 8, 8, 8, 7, 7])) {
        return "INCREASE"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 7, 7, 7])) {
        return "MEETING"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 8, 8, 8])) {
        return "RISING"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 8, 7, 8])) {
        return "THE WELL"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 7, 7, 8, 7])) {
        return "THE CAULDRON"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 8, 8, 7])) {
        return "MOUNTAIN"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 7, 8, 8])) {
        return "MAKING A YOUNG GIRL MARRY"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 7, 8, 7])) {
        return "TRAVEL"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 7, 7, 8])) {
        return "JOY"
      }else if (JSON.stringify(array) === JSON.stringify([7, 7, 8, 8, 7, 8])) {
        return "DISCIPLINE"
      }else if (JSON.stringify(array) === JSON.stringify([8, 8, 7, 7, 8, 8])) {
        return "PREDOMINANCE OF THE SMALL"
      }else if (JSON.stringify(array) === JSON.stringify([8, 7, 8, 7, 8, 7])) {
        return "UNSETTLED"
      }
    }

    hex0.textContent = hexElements[0];
    hex1.textContent = hexElements[1];
    hex2.textContent = hexElements[2];
    hex3.textContent = hexElements[3];
    hex4.textContent = hexElements[4];
    hex5.textContent = hexElements[5];
    oldHex0.textContent = oldHex[0];
    oldHex1.textContent = oldHex[1];
    oldHex2.textContent = oldHex[2];
    oldHex3.textContent = oldHex[3];
    oldHex4.textContent = oldHex[4];
    oldHex5.textContent = oldHex[5];
    newHex0.textContent = newHex[0];
    newHex1.textContent = newHex[1];
    newHex2.textContent = newHex[2];
    newHex3.textContent = newHex[3];
    newHex4.textContent = newHex[4];
    newHex5.textContent = newHex[5];
    divinationStatement.textContent = "Quite auspicious... or is it? Consult an I Ching for more";
}
