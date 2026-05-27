let score = 0
let click = 1
let mamie = 0
let cursor = 0
let Mamie_counter = document.getElementById("Mamie-counter")
let counter = document.getElementById("counter")
let prix_mamie = 5
let prix_cursor = 1

let save = {
    scores: score ,
    nbr_mamie: mamie,
    nbr_cursor: cursor,
    clicks: click,
}

function ScoreAdd() {
    score += click
    let counter = document.getElementById("counter")
    counter.textContent = score
    save.scores = score
    return score;
}

function AutoCursor() {
    if (score >= prix_cursor) {
        cursor += 1
        let Cursor_counter = document.getElementById("Cursor-counter")
        Cursor_counter.textContent = cursor
        score = score - prix_cursor
        save.nbr_cursor = cursor
        counter.textContent = score
    }
    return cursor
}

function MultiplierMamie() {
    if (score >= prix_mamie) {
        mamie += 1
        let Mamie_counter = document.getElementById("Mamie-counter")
        Mamie_counter.textContent = mamie
        score = score - prix_mamie
        click = click + (0.3 * mamie)
        save.nbr_mamie = mamie
        save.clicks = click
        counter.textContent = score
    }
    return mamie;
}

function timer(){
    score += cursor * 0.1
    score += mamie * 0.3

    let counter = document.getElementById("counter")
    counter.textContent = Math.floor(score)
}
setInterval(timer, 1000)


console.log(save)
