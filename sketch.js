//setup();
//draw();
//let gui;
let mode = "start";
let bgColor = [220, 220, 220];
let typedText = "";
let spotifyEmbed;
let todoPg;
let pgX, pgY, pgW, pgH;
let uncheckedBtn, checkedBtn;
//let tasks = [];

//let taskInput;
//let addTaskButton;

let tasks = [];
let currentTask = "";

let scrollOffset = 0;

let leftMargin = 225; //180;
let textMargin = 260; //180;
let topMargin = 140;

let startY = 0; //pgY + topMargin;
let textWidthLimit = 0;

let startImg;
let writeImg;
let musicImg;
let backBtnImg; ///

//let pageTop = 100;
//let pageBottom = 500;


//function preload() {
//    todoPg = loadImage("todo.PNG")
//}

// *song variables
let songs = [];
let currentSong = 0;

let playerImg;
let playImg;
let pauseImg;
let nextImg;
let prevImg;
let songNames = [
  "christmastime is here",
  "the great pumpkin waltz",
  "tangerine",
  "gracioso",
  "in the afternoon",
  "i remember clifford",
  "winter wonderland",
  "porco rosso"
];
//console.log(loadSound);



// Replace with your Spotify track/playlist embed URL (add /embed/ after ://spotify.com) OLD


//  createCanvas(600, 400);

//function preload() {
//}

async function setup() {
    todoPg = await loadImage("todo.PNG")

    bgImg = await loadImage("images/bg.PNG");

    //menu import
    startImg = await loadImage("images/start.PNG");
    writeImg = await loadImage("images/todoButton.PNG");
    musicImg = await loadImage("images/dvd.PNG");
    backBtnImg = await loadImage("images/back.PNG");

    // song img import
    playerImg = await loadImage("images/player.PNG");
    playImg = await loadImage("images/play.PNG");
    pauseImg = await loadImage("images/pause.PNG");
    nextImg = await loadImage("images/next.PNG");
    prevImg = await loadImage("images/prev.PNG");
    
    console.log(playerImg);
    console.log(playImg);
    console.log(pauseImg);
    console.log(nextImg);
    console.log(prevImg);

    createCanvas(windowWidth,windowHeight);//(800, 600);

    textSize(18);
    fill("purple");


    // song imports
    songs[0] =  await loadSound("test.mp3");
    songs[1] = await loadSound("great-pumpkin.mp3");
    songs[2] = await loadSound("tangerine.mp3"); //await loadSound("music/Herb Alpert & The Tijuana Brass - Tangerine.mp3");
    songs[3] = await loadSound("gracioso.mp3");
    songs[4] = await loadSound("in-the-afternoon.mp3");
    songs[5] = await loadSound("i-remember-clifford.mp3");
    songs[6] = await loadSound("winter-wonderland.mp3");
    songs[7] = await loadSound("il-porco-rosso.mp3");

//    stroke("purple")

    // 1. Create the typing area (hidden at start)
//old    textBox = createElement("textarea");
//    textBox.attribute("placeholder", "Start typing here...");
//    textBox.position(pgX + 30, pgY + 30);
//    textBox.size(width-600, height - 350);
    //textBox.position(windowWidth*0.5,windowHeight*0.5);//(width-600,height-600)//(260, 135);
    //textBox.size(500, 520);

    //style
/*    textBox.style("font-family", "tomarik-introvert")
    textBox.style("font-size", "18px");
    textBox.style("padding", "15px");
    textBox.style("background", "transparent");
    textBox.style("border", "none");
    textBox.style("outline", "none");
    textBox.style("resize", "none");
    textBox.style("color", "purple");
    textBox.style("z-index", "1000");
    textBox.hide();
*/

    // add task button
   // addTaskButton = createButton("☐ New Task");
    //addTaskButton.position(260, 5);

    // completed task button
   // doneTaskButton = createButton("☑ Done");
    //doneTaskButton.position(370, 5);

//    addTaskButton.hide();
//    doneTaskButton.hide();

    //task input/button
    taskInput = createInput("");
    taskInput.attribute("placeholder", "Enter a task...");
    taskInput.position(250, 40);
    taskInput.size(300);

    addTaskButton = createButton("Add Task");
    addTaskButton.position(560, 40);

    addTaskButton.mousePressed(addTask);

    taskInput.hide();
    addTaskButton.hide();


    //// Create Spotify iframe (hidden at start) (OLD)*
    // spotifyEmbed = createElement("iframe");
    //spotifyEmbed.attribute("src", SPOTIFY_EMBED_URL);
    //spotifyEmbed.attribute("width", "350");
    //spotifyEmbed.attribute("height", "152");
    //spotifyEmbed.attribute("frameborder", "0");
    //spotifyEmbed.attribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
    //spotifyEmbed.position(125, 110);
    //spotifyEmbed.hide();

    //gui = createGui("Controls");
    //gui.prototype.addButton("Start", showMenuButtons); /// **** here to edit the look of menu



/*    uncheckedBtn = createButton("☐");
    uncheckedBtn.mousePressed(() => {
    textBox.value(textBox.value() + "☐ ");
  });

    checkedBtn = createButton("☑");
    checkedBtn.mousePressed(() => {
    textBox.value(textBox.value() + "☑ ");
  });*/



    ////gui = createGui("Controls");
  
    //// // Initial button
    ////gui.prototype.addButton("Start", onStartClick);

    //gui = createGui("Controls");
    //gui.prototype.addButton("Change Background", function() {
    //bgColor = [random(255), random(255), random(255)];
  //});
    
    ///let canvas = createCanvas(800, 600);
    
    //canvas.parent("canvas-container")

    //gui = createGui();
    //b = createButton("Button", 100, 50, 200, 50);

    updateLayout();
}

function addTask() {

  let newTask = taskInput.value().trim();

  if (newTask !== "") {

    tasks.push({
      text: newTask,
      done: false
    });

    taskInput.value("");
  }
}


function updateLayout() {
  pgX = width * 0.15;
  pgY = height * 0.08;
  pgW = width * 0.5;
  pgH = height * 0.8;

  let pageLeft = pgX + 260;
  let pageRight = pgX + pgW - 200; //wrap per amount of text; 150; 60

  textWidthLimit = pageRight - pageLeft;
  //textBox.position(pgX + 30, pgY + 30);
  //textBox.size(pgW - 60, pgH - 60);
}

function draw() {
 /* background(220);
  image(
            bgImg,
            pgX,
            pgY,
            pgW,
            pgH + 100
          );*/
  image(
        bgImg,
        200,
        0,
        width-400,
        height
        );
  
  if (mode === "start") {

    image(
        startImg,
        width/2 - 450,
        height/2 - 400,
        700,
        600
    );
  }
  if (mode === "menu") {

    image(
        writeImg,
        320,
        240,
        500,
        550
    );

    image(
        musicImg,
        563,
        130,
        420,
        450
    );
}


if (mode === "type") {

    image(
        backBtnImg,
        140,
        20,
        220,
        220
    );

    /*image(
        todoPg,
        pgX,
        pgY,
        pgW,
        pgH + 100
    );*/

    drawTasks();
  }

  if (mode === "spotify") {

    image(
        backBtnImg,
        140,
        20,
        220,
        220
    );

    drawMusicPlayer();
  }

  updateLayout();
    if (mode === "type") {
    // White page with typing // replaced w notebook
        image(todoPg,pgX+30,pgY,pgW,pgH+100);//200,0,width-200,height);
        

        drawingContext.save();

        drawingContext.beginPath();

        drawingContext.rect(
            pgX + 120,
            pgY + 80,
            pgW - 200,
            pgH - 120
        );

        drawingContext.clip();

        // text settings
        fill("purple");
        //textSize(24);
        textAlign(LEFT, TOP);
        textFont("tomarik-introvert")

        drawTasks();

        drawingContext.restore();

        // draw typed text
       // textFont('tomarik-introvert')
        text(typedText, 100, 80, 600, 450);
        }
    //if (mode === "type") {
    //background(255); // White page
  //} 
    else if (mode === "spotify") {
        //background(255);
        /*image(
        bgImg,
        200,
        0,
        width-400,
        height
        );*/

        fill("purple");//255);
//        stroke("purple");//0);
        //text("Click Back in the menu to return", 280, 190);
        drawMusicPlayer();
  //} else {
    //''//background(220);
  }

    //background(220);
    ////background(bgColor);
    //print("hello world")
    //console.log("hello world");
    //val = 0
    ///fill("teal")
    //fill(val)
    ///circle(400, 400, 200)

    //drawGui();

    //if (b.isPressed) {
    //    print(b.label + " pressed.");
    //}

    //if (b.isHeld) {
    //    fill(255, 0, 0);
    //    ellipse(200, 300, 100);
    //}

}

// -- music
function drawMusicPlayer() {

    image(
        playerImg,
        width/2 - 350, //250
        height/2 - 350, //150
        700,
        700
    );

    drawPlayerButtons();

    drawSongInfo();

    drawProgressBar();
}

function drawPlayerButtons() {

    let x = width/2;
    let y = height/2 + 70;

    if (songs[currentSong].isPlaying()) {

        image(
            pauseImg,
            x - 260,
            y - 250,
            550,
            550
        );

    } else {

        image(
            playImg,
            x - 260,
            y - 250,
            550,
            550
        );
    }

    image(
        prevImg,
        x - 300,
        y - 225,
        550,
        550
    );

    image(
        nextImg,
        x - 220,
        y - 230,
        550,
        550
    );
}

function drawSongInfo() {

    fill("purple");
    textFont("tomarik-introvert")
    textSize(18)
    textAlign(CENTER);
    push();

    text(
        songNames[currentSong],
        width/2,
        height/2 + 10
    );
}

function drawProgressBar() {

    let x = width/2 - 150;
    let y = height/2;

    let duration =
        songs[currentSong].duration();
    
    console.log(typeof songs[currentSong].currentTime); // ****
    console.log(typeof songs[currentSong].duration);
    console.log(songs[currentSong]);

    let current = 0;
        //songs[currentSong].currentTime();

    let progress =
        map(
            current,
            0,
            duration,
            0,
            100
        );
    

    textSize(9)
    stroke(150);
    line(x + 80, y + 30, x + 220, y + 30);

    stroke("purple");
    line(x + 80, y + 30, x + 220 + progress, y + 30);
    
    noStroke();

    fill("purple");

    text(
        formatTime(
            0//songs[currentSong].currentTime()
        ),
        x + 80,
        y + 50
    );

    text(
        formatTime(
            songs[currentSong].duration()
        ),
        x + 220,
        y + 50
    );
    pop();
}

function formatTime(seconds) {

    //textSize(9)
    let mins =
        floor(seconds / 60);

    let secs =
        floor(seconds % 60);

    if (secs < 10) {
        secs = "0" + secs;
    }

    return mins + ":" + secs;
}



// --- View Switchers ---


function showMenuButtons() {
  mode = "menu";
//  textBox.hide();
  /// spotifyEmbed.hide();
  taskInput.hide();
  addTaskButton.hide();
  //gui.show();

  //addTaskButton.hide();
  //doneTaskButton.hide();

  // Clear existing buttons safely
  //gui.prototype.removeControl("Start");
  //gui.prototype.removeControl("Back");

  // Add the two main buttons
  //gui.prototype.addButton("Write Page", openTypingPage);
  //gui.prototype.addButton("Play Music", openMusic);
}

function openTypingPage() {
  mode = "type";
//  textBox.show();
//  addTaskButton.show();
//  doneTaskButton.show();
//  textBox.elt.focus(); // Automatically puts the cursor inside the box so you can type right away

  //taskInput.show();
  //addTaskButton.show();

  // Swap the two buttons for a Back button
  //gui.prototype.removeControl("Write Page");
  //gui.prototype.removeControl("Play Music");
  //gui.prototype.addButton("Back", showMenuButtons);
  //gui.hide(); // Hides the entire GUI panel cleanly
}

function openMusic() {
  mode = "spotify";
  //spotifyEmbed.show();

  // Replace the two buttons with a Back button
  //gui.prototype.removeControl("Write Page");
  //gui.prototype.removeControl("Play Music");
  //gui.prototype.addButton("Back", showMenuButtons);
}

function wrapText(str, maxWidth) {

  let words = str.split(" ");
  let lines = [];
  let currentLine = "";

  for (let word of words) {

    let testLine = currentLine + word + " ";

    if (textWidth(testLine) > maxWidth) {

      if (textWidth(word) > maxWidth) {

        let partial = "";

        for (let letter of word) {

          if (
            textWidth(partial + letter)
            > maxWidth - 20
          ) {

            lines.push(partial + "-");
            partial = letter;

          } else {

            partial += letter;
          }
        }

        currentLine = partial + " ";

      } else {

        lines.push(currentLine);
        currentLine = word + " ";
      }
    }
    /*if (textWidth(testLine) > maxWidth) {

      lines.push(currentLine);
      currentLine = word + " ";

    }*/ else {

      currentLine = testLine;
    }
  }

  lines.push(currentLine);

  return lines.join("\n");
}

function drawTasks() {

  let startY = pgY + 178; //140

  let pageTop = pgY + 177; // ******  have top of pg disappear like bottom
  let pageBottom = pgY + pgH - 50;

  let pageLeft = pgX + 250; 
  let pageRight = pgX + pgW - 200;//150; 60;

  let textWidthLimit = pageRight - pageLeft;

  let currentY = startY - scrollOffset;

  fill("purple");
//  stroke("purple")
  textSize(24);

  for (let i = 0; i < tasks.length; i++) {

    let y = currentY;
    
    let wrappedText = wrapText(
      tasks[i].text,
      textWidthLimit
    );

    let wrappedLines =
      wrappedText.split("\n").length;

    let taskHeight =
      wrappedLines * 32; // **
      

    if (
      y + taskHeight >= pageTop &&
      y <= pageBottom) { //(y >= pageTop - 100 && y <= pageBottom) { ***

      if (tasks[i].done) {
        text("☑", pgX + 225, y); //180
      } else {
        text("☐", pgX + 225, y);
      }

      //let wrappedText = wrapText(
      //  tasks[i].text,
      //  textWidthLimit
      //);

      text(
        wrappedText,
        pgX + 260, //220
        y
      );
      /*text(
        tasks[i].text,
        pgX + 220,
        y,
        textWidthLimit,
        1000
      );*/

      if (tasks[i].done) {

        let wrappedText = wrapText(
          tasks[i].text,
          textWidthLimit
        );

        let lines = wrappedText.split("\n");

        stroke("purple");

        for (let j = 0; j < lines.length; j++) {

          let lineWidth = textWidth(lines[j]);

          line(
            pgX + 260,
            y + j * 32 + 14,
            pgX + 260 + lineWidth,
            y + j * 32 + 14
          );
        }
        /*let w = min(
          textWidth(tasks[i].text),
          textWidthLimit
        );

        stroke(0);

        line(
          pgX + 220,
          y + 14,
          pgX + 220 + w,
          y + 14
        );*/

        noStroke();
      }
    }

    // Calculate how many visual lines this task needs
    
    
    /*let wrappedLines = max(
      1,
      ceil(
        textWidth(tasks[i].text) /
        textWidthLimit
      )
    );*/

    currentY += wrappedLines * 32 + 20;
  }

  // Current typing line  ***

  let typingY = currentY;

  if (
    typingY >= pageTop &&
    typingY <= pageBottom
  ) {

    text("☐", pgX + 225, typingY);

    let wrappedCurrent = wrapText(
      currentTask,
      textWidthLimit
    );

    text(
      wrappedCurrent,
      pgX + 260,
      typingY
    );
    /*text(
      currentTask,
      pgX + 220,
      typingY,
      textWidthLimit,
      1000
    );*/
  }
}


/*function drawTasks() { NEW OLD

  let startY = pgY + 140;//pgY + 140; 0?
  let spacing = 60;
//  let textW = pgW - 250;


  let pageTop = pgY + 80;
  let pageBottom = pgY + pgH - 50;
  let pageLeft = pgX + 120; //120 (220?) **
  let pageRight = pgX + pgW - 60;
  let textWidthLimit =
  pageRight - pageLeft;
  let currentY = startY - scrollOffset;

  textSize(24);

  for (let i = 0; i < tasks.length; i++) {

    //let y = startY + i * spacing - scrollOffset;
    let y = currentY

    if (y >= pageTop && y <= pageBottom) { /// ** might have to put the img measurements here ***
      if (tasks[i].done) {
        text("☑", pgX+180, y); //180<--60;;
      } else {
        text("☐", pgX+180, y);//180<--100, y); ///need to change checkbox & strikethru location **
      }

      text(tasks[i].text, pgX+220, y, textWidthLimit,1000);// 220 <-- prev 100;; 140, y);

      if (tasks[i].done) {

        let w = textWidth(tasks[i].text);

        stroke(0);

        line(
        pgX + 220,
        y + 12,
        pgX + 220 + w,
        y + 12
        ); //** 
        /*line( OLD
        140,
        y - 8,
        140 + w,
        y - 8
        );
        // OLD line(
        //  140,
        //  y - 8,
        //  140 + w,
        //  y - 8
        //);

        noStroke();
      }
    }
  }

  // current typing line
  fill(0);

  let typingY =
  startY + tasks.length * spacing - scrollOffset; // ***

  if (
  typingY >= pageTop &&
  typingY <= pageBottom
) {
    text("☐", pgX + 180, typingY); //*** 60 p
    text(currentTask, pgX + 220, typingY, textWidthLimit, 1000); // 100 prev **
}
  //text(currentTask + "|", pgX + 100, typingY);

  // OLD text("☐", 100, startY + tasks.length * spacing - scrollOffset);

  // let typingY =
  // startY + tasks.length * spacing - scrollOffset;

  // text("☐", 100, typingY);
  // text(currentTask + "|", 140, typingY);

  /*text(
    currentTask + "|",
    140,
    startY + tasks.length * spacing - scrollOffset
  );
}*/

/*function drawTasks() { OLD

  textSize(24);

  for (let i = 0; i < tasks.length; i++) {

    let y = 130 + i * 40;

    // Draw checkbox
    if (tasks[i].done) {
      text("☑", 120, y);
    } else {
      text("☐", 120, y);
    }

    // Draw task text
    text(tasks[i].text, 160, y);

    // Strikethrough completed tasks
    if (tasks[i].done) {

      let w = textWidth(tasks[i].text);

      stroke(0);
      line(160, y - 8, 160 + w, y - 8);

      noStroke();
    }
  }
}*/

/*function drawTasks() {

  textSize(24);

  for (let i = 0; i < tasks.length; i++) {

    let y = 150 + i * 40;

    if (tasks[i].done) {
      text("☑", 120, y);
    } else {
      text("☐", 120, y);
    }

    text(tasks[i].text, 160, y);
  }
}*/

function mousePressed() {

  userStartAudio();

  if (
    mode === "start" &&
    mouseX > width/2 - 150 &&
    mouseX < width/2 + 150 &&
    mouseY > height/2 - 100 &&
    mouseY < height/2 + 100
) {

    mode = "menu";
    return;
  }

if (
    (mode === "type" || mode === "spotify") &&
    mouseX > 140 &&
    mouseX < 300 &&
    mouseY > 20 &&
    mouseY < 150
) {

    mode = "menu";
    return;
}

if (
    mode === "menu" &&
    mouseX > 450 &&
    mouseX < 700 &&
    mouseY > 500 &&
    mouseY < 900
) {
    mode = "type";
    return;
  }

  if (
    mode === "menu" &&
    mouseX > 600 &&
    mouseX < 900 &&
    mouseY > 150 &&
    mouseY < 500
) {
    mode = "spotify";
    return;
  }



  if (mode !== "type" && mode !== "spotify") return;

  //  console.log(getAudioContext().state);

  //  if (songs[0]) {
  //      songs[0].play();
    //}



  //--music
  //play/pause
  if (
    mode === "spotify" &&
    /*mouseX > x - 260 &&
    mouseX < x + 290 &&
    mouseY > y - 250 &&
    mouseY < y + 300*/
    mouseX > width/2 - 25 &&
    mouseX < width/2 + 50 &&
    mouseY > height/2 + 185 &&
    mouseY < height/2 + 275
) {

    if (songs[currentSong].isPlaying()) {
        songs[currentSong].pause();
    } else {
        songs[currentSong].play();
    }
  }

  //next song
  if (
    mode === "spotify" &&
    mouseX > width/2 + 100 &&
    mouseX < width/2 + 150
) {

    songs[currentSong].stop();

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    songs[currentSong].play();
  }

  //prev song
  if (
  mode === "spotify" &&
  mouseX > width/2 - 130 &&
  mouseX < width/2 - 50
) {

    songs[currentSong].stop();

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    songs[currentSong].play();
  }


  //--todo

  let startY = pgY + 168; //+ 190; fix ***
  //let spacing = 60; //40 prev

  let currentY = startY - scrollOffset;

for (let i = 0; i < tasks.length; i++) {

    let y = currentY;

    let wrappedText = wrapText(
        tasks[i].text,
        textWidthLimit
    );

    let wrappedLines =
        wrappedText.split("\n").length;

    let taskHeight =
    wrappedLines * 32;

    let checkboxX = pgX + leftMargin;
    //let textX = pgX + 260;

    if (
        mouseX > checkboxX - 15 &&
        mouseX < checkboxX + 25 &&
        mouseY > y - 20 &&
        mouseY < y + max(40, taskHeight) //+ 20 //taskHeight//25 // ***** checkbox click and page scroll height
    ) {
        tasks[i].done = !tasks[i].done;
        break;
    }

    currentY += wrappedLines * 32 + 20;
  }
  /*for (let i = 0; i < tasks.length; i++) { OLD

    let y = startY + i * spacing - scrollOffset;

    let checkboxX = pgX + leftMargin; //60

    if (
      mouseX > checkboxX - 15 && //mouseX > pgX + 50 && //mouseX > 90 &&
      mouseX < checkboxX + 25 && //mouseX < pgX + 90 && //mouseX < 130 &&
      mouseY > y - 20 && //20 prev ***
      mouseY < y + 20
    ) {

      tasks[i].done = !tasks[i].done;
      break;
    }
  }*/
}

function mouseWheel(event) {
  let pageTop = pgY + 80;
  let pageBottom = pgY + pgH - 50;

  let visibleHeight = pageBottom - (pageTop + 200);

  //let visibleHeight = pgH - 260; //or pageBottom - pageTop ****

  scrollOffset += event.delta;

  let totalHeight = 0;

for (let task of tasks) {

  let wrappedText =
      wrapText(
        task.text,
        textWidthLimit
      );

  let wrappedLines =
      wrappedText.split("\n").length;

  totalHeight +=
      wrappedLines * 32 + 20;
  }

  let wrappedCurrent =
      wrapText(
        currentTask,
        textWidthLimit
      );

  let currentLines =
      wrappedCurrent.split("\n").length;

  totalHeight += currentLines * 32;

  totalHeight += 50; //50; 150

  scrollOffset = constrain(
    scrollOffset,
    0,
    max(
      0,
      totalHeight - visibleHeight
    )
  );
  /*scrollOffset = constrain(
    scrollOffset,
    0,
    max(0, tasks.length * 60 - visibleHeight) //40 - (pgH - 200))//400) // *** pg letter len
  );*/

  return false;
}

/*function mousePressed() { OLD

  if (mode !== "type") return;

  for (let i = 0; i < tasks.length; i++) {

    let y = 130 + i * 40;

    if (
      mouseX > 115 &&
      mouseX < 145 &&
      mouseY > y - 25 &&
      mouseY < y + 5
    ) {

      tasks[i].done = !tasks[i].done;
      return;
    }
  }
}*/

// --- Keyboard Handling for Typing & ESC ---
function keyTyped() {

  if (mode !== "type") return;

  if (key.length > 1) return;

  currentTask += key;

  //currentTask += key; ***
/*  let testText = currentTask + key;

if (textWidth(testText) > textWidthLimit - 50) {

  tasks.push({
    text: currentTask,
    done: false
  });

  currentTask = key;

} else {

  currentTask += key;
}

  return false;
*/}

/*function keyTyped() {

  if (mode !== "type") return;

  // Don't add special keys
  if (keyCode === ENTER || keyCode === RETURN) {
    return false;
  }

  currentTask += key;
}*/


/*function keyTyped() { OLD
  if (mode === "type") {
    currentTask += key;
  }
}*/


function keyPressed() {

  console.log("Pressed:", key, keyCode);

  if (mode !== "type") return;

  if (key === "Enter") { //if (keyCode === ENTER || keyCode === RETURN) {

    console.log("ENTER DETECTED");

    if (currentTask.trim() !== "") {

      tasks.push({
        text: currentTask,
        done: false
      });

      currentTask = "";
    }

    return false;
  }

  if (key === "Backspace") { //(keyCode === BACKSPACE) {

    currentTask = currentTask.slice(0, -1);
    return false;
  }
}

/*function keyTyped() {
  if (mode === "type") {
    typedText += key;
  }
}

function keyPressed() {
  if (mode === "type") {

    if (keyCode === BACKSPACE) {
      typedText = typedText.slice(0, -1);
      return false;
    }

    if (keyCode === ENTER) {
      typedText += "\n";
      return false;
    }
  }
}*/ /////////

//function keyPressed() {
//  if (mode === "type" && keyCode === BACKSPACE) {
//    typedText = typedText.slice(0, -1);
//  }

  // Return to the two buttons on ESC
//  if ((mode === "type" || mode === "spotify") && keyCode === ESCAPE) {
//    if (mode === "type") {
//      gui.prototype.removeControl("Write Page");
//      gui.prototype.removeControl("Play Spotify");
//    }
//    showMenuButtons();
//  }
//}



//function onStartClick() {
  // 1. Remove the clicked button using its exact title
//  gui.prototype.removeControl("Start");

  // 2. Add two new buttons
//  gui.prototype.addButton("Make Red", function() {
//    bgColor =;
//  });

//  gui.prototype.addButton("Make Blue", function() {
//    bgColor =;
//  });
//}


//function changeBackground() {
//  bgColor = [random(255), random(255), random(255)];
//}

//function touchMoved() {
//    return false;

//}

//function mouseReleased() {
//    val += 50
//}


//function windowResized() {
//  resizeCanvas(windowWidth, windowHeight);
//  updateLayout();
//}


//electron and p5.gui libraries added in
