// Personaliza aquí
var NAME = "Lucy";
var FROM = "Axel";
var LETTER = [
  "Holaa! Ha pasado un tiempo desde la última vez que nos vimos, y aunque la vida nos haya llevado por caminos diferentes, en la vida hay personas que simplemente no dejan de ser importantes. Para mi, tú eres una de ellas." + "\r\nA veces me pongo a pensar en todo el tiempo que ha pasado y en cómo, a pesar de la distancia, sigo guardándote un cariño enorme. Quizás no hablemos todos los días ni compartamos tantos momentos como antes, pero eso no cambia el lugar que tienes en mi vida. Porque para mí nunca has sido solamente una amiga. Siempre te he considerado como una hermana, y hay vínculos que ni el tiempo ni la distancia pueden borrar...",
  "Hay algo que siempre me ha parecido especial de nuestra historia, y es que, de alguna manera, compartíamos más cosas de las que cualquiera podría imaginar.\r\n\r\nAmbos sabemos lo que significaba tener que lidiar con nuestros problemas del corazón, y aunque no era precisamente algo que hubiéramos elegido, de alguna forma terminó convirtiéndose en otra cosa que nos unía.\r\n\r\nPor eso me gusta pensar que lo de 'amigos del corazón' nos quedaba bastante bien. Y no solamente por aquello que compartíamos, sino porque, más allá de cualquier circunstancia, siempre estuvimos ahí para acompañarnos.\r\n\r\nQuiero que sepas que agradezco muchísimo haberte tenido en mi vida. Quizás no te lo dije suficientes veces, pero tu compañía significó mucho para mí, y todavía guardo ese cariño de una manera muy especial...",
  "Ojalá la vida nos dé pronto la oportunidad de volver a vernos, sentarnos a hablar y reírnos de cualquier tontería (o que me volvas a explicar todo el lore de El Cuarteto de Nos). No sé cuándo será, pero espero que ese día llegue. Mientras tanto, quiero que disfrutes muchísimo tu día, que cumplas muchos años más y que nunca olvides lo especial que eres para mí. Feliz cumpleaños, hermanita. Te quiero muchísimo. ❤️"
];
var SECRET_NOTE = "La página esta la debia de tener lista para tu fiesta pero honestamente no me dio tiempo xd espero que igualmente te guste :v"; 

var $ = function(id){ return document.getElementById(id); };
var title = NAME ? "¡Feliz cumpleaños, " + NAME + "!" : "¡Feliz cumpleaños!";
$("ttl").textContent = title;
$("giftTitle").textContent = NAME ? "¡Tienes un regalo, " + NAME + "!" : "¡Tienes un regalo!";
document.title = title;

var GAMES = ["Memoria", "Atrapa", "Pastel"];
var DONE = [false, false, false];

function goTab(id){
  document.querySelector('.tabs button[data-p="' + id + '"]').click();
}

function appendParagraphs(container, text){
  var parts = text.split(/(\.+|\r?\n+)/);
  for (var partIndex = 0; partIndex < parts.length; partIndex += 2){
    var sentence = parts[partIndex].trim();
    if (!sentence) continue;
    var paragraph = document.createElement("p");
    var punctuation = parts[partIndex + 1] || "";
    paragraph.textContent = sentence + (/^\.+$/.test(punctuation) ? punctuation : "");
    container.appendChild(paragraph);
  }
}

function render(){
  var box = $("slots");
  box.innerHTML = "";
  var count = DONE.filter(Boolean).length;
  $("prog").textContent = count + "/3 notas";

  LETTER.forEach(function(text, i){
    var note = document.createElement("div");
    if (DONE[i]){
      note.className = "slot open c" + i;
      appendParagraphs(note, text);
    } else {
      note.className = "slot";
      var label = document.createElement("span");
      label.textContent = "🔒 Nota " + (i + 1) + ": completa " + GAMES[i];
      note.appendChild(label);

      var button = document.createElement("button");
      button.className = "btn";
      button.textContent = "Ir a jugar";
      button.addEventListener("click", function(){ goTab("p" + (i + 2)); });
      note.appendChild(button);
    }
    box.appendChild(note);
  });

  $("head2").textContent = count === 3 ? "Tu carta completa ✨" : "Tu mensaje secreto";
  $("sign").hidden = count !== 3;
  $("sign").textContent = "Con mucho cariño" + (FROM ? ", " + FROM : "") + " 💖";
  $("gameHint").hidden = count === 3;
  $("secretArea").hidden = count !== 3;
}

function unlock(i){
  if (DONE[i]) return;
  DONE[i] = true;
  render();
  if (DONE.every(Boolean)){
    setTimeout(function(){
      goTab("p1");
      confetti(window.innerWidth / 2, window.innerHeight / 3);
    }, 1800);
  }
}
render();

$("secretButton").addEventListener("click", function(){
  var note = $("secretNote");
  note.innerHTML = "";
  appendParagraphs(note, SECRET_NOTE);
  note.hidden = !note.hidden;
  this.setAttribute("aria-expanded", !note.hidden);
  this.textContent = note.hidden
    ? "Abrir nota secreta (disclaimer)"
    : "Cerrar nota secreta";
});

var tabs = document.querySelectorAll(".tabs button");
tabs.forEach(function(tab){
  tab.addEventListener("click", function(){
    tabs.forEach(function(item){ item.setAttribute("aria-selected", item === tab); });
    ["p1","p2","p3","p4"].forEach(function(id){
      $(id).hidden = id !== tab.dataset.p;
    });
    if (tab.dataset.p !== "p3") stopCatch();
  });
});

function confetti(x, y){
  var colors = ["#ff9ec4","#bfe3ff","#fff2a6","#bdeedd","#dccdff"];
  for (var i=0;i<46;i++){
    var piece = document.createElement("span");
    piece.className = "c";
    var angle = Math.random()*Math.PI*2;
    var distance = 80 + Math.random()*180;
    piece.style.left = x+"px";
    piece.style.top = y+"px";
    piece.style.background = colors[i%colors.length];
    piece.style.borderRadius = i%2 ? "50%" : "2px";
    piece.style.setProperty("--dx", Math.cos(angle)*distance+"px");
    piece.style.setProperty("--dy", Math.sin(angle)*distance+60+"px");
    document.body.appendChild(piece);
    setTimeout(function(element){ element.remove(); }, 1200, piece);
  }
}

$("openGift").addEventListener("click", function(event){
  var rect = event.currentTarget.getBoundingClientRect();
  $("giftScreen").hidden = true;
  $("book").hidden = false;
  document.querySelector('.tabs button[data-p="p1"]').focus();
  confetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
});

var lit = 0;
var blown = false;
function buildCake(){
  lit = 0;
  blown = false;
  $("cakeMsg").textContent = "";
  $("blow").disabled = true;
  $("blow").textContent = "Soplar 💨";
  var container = $("candles");
  container.innerHTML = "";

  for (var i=0;i<5;i++){
    var candle = document.createElement("button");
    candle.className = "candle";
    candle.setAttribute("aria-label", "Encender velita");
    candle.innerHTML = '<span class="f"></span><span class="s"></span>';
    candle.addEventListener("click", (function(button){
      return function(){
        if (blown || button.dataset.on) return;
        button.dataset.on = "1";
        button.firstChild.textContent = "🔥";
        button.firstChild.classList.add("lit");
        lit++;
        if (lit === 5) $("blow").disabled = false;
      };
    })(candle));
    container.appendChild(candle);
  }
}

$("blow").addEventListener("click", function(event){
  if (blown){ buildCake(); return; }
  if (lit < 5) return;
  blown = true;
  document.querySelectorAll(".candle .f").forEach(function(flame){
    flame.textContent = "💨";
    flame.classList.remove("lit");
  });
  $("cakeMsg").textContent = "¡Deseo pedido! 🎂 Nota 3 desbloqueada ✨";
  $("blow").textContent = "Otra vez";
  var rect = event.currentTarget.getBoundingClientRect();
  confetti(rect.left + rect.width / 2, rect.top);
  unlock(2);
});
buildCake();

var ICONS = [
  { id:"piano", src:"icon/1.jpg", name:"My Sweet Piano" },
  { id:"mocha", src:"icon/2.jpg", name:"Mocha" },
  { id:"hello-kitty", src:"icon/3.jpg", name:"Hello Kitty" },
  { id:"keroppi", src:"icon/4.jpg", name:"Keroppi" },
  { id:"kuromi", src:"icon/5.jpg", name:"Kuromi" },
  { id:"cinnamoroll", src:"icon/6.jpg", name:"Cinnamoroll" },
  { id:"pompompurin", src:"icon/7.jpg", name:"Pompompurin" },
  { id:"chococat", src:"icon/8.jpg", name:"Chococat" }
];
var first = null;
var lock = false;
var moves = 0;
var pairs = 0;

function shuffle(array){
  for (var i=array.length-1;i>0;i--){
    var j=Math.floor(Math.random()*(i+1));
    var temp=array[i];
    array[i]=array[j];
    array[j]=temp;
  }
  return array;
}

function buildMemory(){
  first = null;
  lock = false;
  moves = 0;
  pairs = 0;
  $("moves").textContent = 0;
  $("pairs").textContent = 0;
  $("win").textContent = "";

  var grid = $("grid");
  grid.innerHTML = "";
  shuffle(ICONS.concat(ICONS)).forEach(function(icon){
    var card = document.createElement("button");
    card.className = "card";
    card.innerHTML = '<span class="card-back" aria-hidden="true">♡</span><img class="memory-icon" alt="">';
    card.dataset.i = icon.id;
    card.dataset.name = icon.name;
    card.querySelector(".memory-icon").src = icon.src;
    card.setAttribute("aria-label", "Carta oculta");
    card.addEventListener("click", function(){ flip(card); });
    grid.appendChild(card);
  });
}

function flip(card){
  if (lock || card.classList.contains("up") || card.classList.contains("ok")) return;
  card.classList.add("up");
  card.setAttribute("aria-label", "Carta de " + card.dataset.name);

  if (!first){ first = card; return; }
  moves++;
  $("moves").textContent = moves;
  var previous = first;
  first = null;

  if (previous.dataset.i === card.dataset.i){
    previous.className = card.className = "card ok";
    pairs++;
    $("pairs").textContent = pairs;
    if (pairs === 8){
      $("win").textContent = "¡Lo lograste en " + moves + " intentos! 🎀 Nota 1 desbloqueada ✨";
      unlock(0);
      var rect = card.getBoundingClientRect();
      confetti(rect.left, rect.top);
    }
  } else {
    lock = true;
    setTimeout(function(){
      [previous,card].forEach(function(item){
        item.className = "card";
        item.setAttribute("aria-label", "Carta oculta");
      });
      lock = false;
    }, 700);
  }
}
$("reset").addEventListener("click", buildMemory);
buildMemory();

// Atrapa
var GOOD = ["🎀","⭐","🍓","🍰","💖","🌸"];
var BAD = "🥦";
var score = 0;
var left = 20;
var spawnT = null;
var clockT = null;
var best = 0;

function stopCatch(){
  clearInterval(spawnT);
  clearInterval(clockT);
  $("sky").querySelectorAll(".fall").forEach(function(item){ item.remove(); });
}

function spawn(){
  var item = document.createElement("button");
  var bad = Math.random() < 0.18;
  item.className = "fall";
  item.textContent = bad ? BAD : GOOD[Math.floor(Math.random()*GOOD.length)];
  item.setAttribute("aria-label", bad ? "Brócoli" : "Regalito");
  item.style.left = "calc((100% - 60px) * " + Math.random().toFixed(3) + ")";
  item.style.setProperty("--h", ($("sky").clientHeight + 60) + "px");
  item.style.animationDuration = (2 + Math.random()*1.6) + "s";
  item.addEventListener("click", function(){
    score = Math.max(0, score + (bad ? -1 : 1));
    $("score").textContent = score;
    item.classList.add("gone");
    setTimeout(function(){ item.remove(); }, 160);
  });
  item.addEventListener("animationend", function(){ item.remove(); });
  $("sky").appendChild(item);
}

function startCatch(){
  stopCatch();
  score = 0;
  left = 20;
  $("score").textContent = 0;
  $("time").textContent = 20;
  $("skyMsg").hidden = true;
  spawnT = setInterval(spawn, 480);
  clockT = setInterval(function(){
    left--;
    $("time").textContent = left;
    if (left <= 0){
      stopCatch();
      if (score > best) best = score;
      $("skyMsg").hidden = false;
      var success = score >= 10;
      if (success) unlock(1);
      $("skyMsg").firstChild.textContent = success
        ? "¡Atrapaste " + score + " puntos! 🎉 Nota 2 desbloqueada ✨"
        : "Atrapaste " + score + ". Necesitas 10 para abrir la nota 2. ¡Inténtalo otra vez!";
      $("start").textContent = "Otra vez";
      $("best").textContent = "Tu mejor marca: " + best;
    }
  }, 1000);
}
$("start").addEventListener("click", startCatch);
