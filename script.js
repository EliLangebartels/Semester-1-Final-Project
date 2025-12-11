let questionNum = 0;
let questions = ["What is the best selling game of all time?", "What is the name of this Minecraft mob?", "How many players does Roblox get monthly?", "What was my favorite Roblox game?", "What is the highest-grossing media franchise of all time?", "Which of these is the best Pokemon to use against Charzard?"];
let pics = ["https://hhsnews.net/wp-content/uploads/2025/01/65e0b59b5a75b-1024x768-1.jpg", "https://i.ytimg.com/vi/V-3618opohg/sddefault.jpg", "https://play-lh.googleusercontent.com/CwP7pmHYs9_jdHh7lF5_ceKJpcJ-ZjPYjv_4nmH77QQ8B3b6-xw68Wuin2DNhN5P7_BE=w3840-h2160-rw", "https://bananatic-15199.kxcdn.com/photos/bananapedia/96aa37360ea0ed2449c6714f2567e8a7.jpg", "https://t4.ftcdn.net/jpg/00/14/72/59/360_F_14725960_FQmzno3JJ9GwGtmMn42ML1fEroduA1yF.jpg", "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYkFIqkNDa9l6EvT4LDdnxMRdNkILayCTYnm0ZGcH-TqOQZRwsD8UBo3r7Cx-GIG0mrvTm2zjUx9rB-bALTwtCFxnGIkdBnZp1ryxhV2voujiTAByKFVTCXokyDeIcR3B4HfcygONAYRP1/s280/Pokemon+Emerald_102.bmp"];
let correctAnswers = ["Minecraft", "Sniffer", "200 mil", "Pokemon: Brick Bronze", "Pokemon", "Blastoise"];
let answers = [
    ["Minecraft", "Tetris", "GTA V", "Bluey: The Videogame"],
    ["Snorter", "Sniffster", "Sniffer", "that's not a real mob"],
    ["50 mil", "100 mil", "200 mil", "300 mil"],
    ["Arsenel", "Jail Break", "Meep City", "Pokemon: Brick Bronze"],
    ["Mario", "Pokemon", "Fortnite", "Hello Kitty"],
    ["Charzard", "Blastoise", "Venusaur", "No Pokemon; you can take him"]
];

addGame()
setQuestion(questions[questionNum], answers[questionNum], pics[questionNum])

//level 2 functions
function setQuestion(question, answers, pic){
    let questionText = document.getElementById("questionText");
    questionText.innerHTML = question;
    let picSrc = document.getElementById("questionPic");
    picSrc.src = pic;
    let btns = document.getElementsByTagName("button");
    for(i=0; i<btns.length; i++){
        btns[i].innerHTML = answers[i];
    }
}
function checkAnswer(element){
    if(correctAnswers[questionNum] == element.innerHTML){
        questionNum++;
        setQuestion(questions[questionNum], answers[questionNum], pics[questionNum]);
    }else{
        questionNum = 0;
        window.location.href = "fail.html";
    }
}

//level 1 function
function addGame(){
    let ranNum = Math.floor(Math.random() * 10);
    let displayNum = document.getElementById("addNum");
    let total = 0;
    let counter = 0;
    let interval = setInterval(function() {
        displayNum.innerHTML = ranNum;
        total = total + ranNum;
        ranNum = Math.floor(Math.random() * 10);
        counter++;
        if (counter >= 6) {
            if(answer == total){
                let btn = document.getElementById("level1Btn");
                btn.innerHTML = "Go to Level 2";
                btn.style.display = "block";
            }else{
                window.location.href = "fail.html";
            }
            clearInterval(interval);
        }
    }, 1000);
}