let music = new Audio('./music.mp3')
let gameover = new Audio('./gameover.mp3')
let ting = new Audio('./ting.mp3')
let turn = 'X'
let isgameOver = false
let reset = document.querySelector('#reset')

// Function to change the turn
const changeTurn = () => {
    return turn === 'X' ? '0' : 'X'
}

// Function to check a win 
const checkWin = () => {
    let boxText = document.getElementsByClassName('boxtext')
    let wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ]
    wins.forEach(e => {
        if ((boxText[e[0]].innerText === boxText[e[1]].innerText) && (boxText[e[2]].innerText === boxText[e[1]].innerText) && (boxText[e[0]].innerText !== '')) {
            document.querySelector('.info').innerText = boxText[e[0]].innerText + 'Won'
            isgameOver = true
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = '200px'
        }
    })
}

// Game Logic
let boxes = document.querySelectorAll('.box')
Array.from(boxes).forEach(element => {
    let boxText = element.querySelector('.boxtext')
    element.addEventListener('click', () => {
        if (boxText.innerText == '') {
            boxText.innerText = turn
            turn = changeTurn()
            ting.play()
            checkWin()
            if (!isgameOver) {
                document.getElementsByClassName('info')[0].innerText = 'Turn for' + turn
            }
        }
    })
});

reset.addEventListener('click', () => {
    let boxText = document.querySelectorAll('.boxtext')
    Array.from(boxText).forEach(element => {
        element.innerText = ''
    })
    turn = 'X'
    isgameOver = false
    document.getElementsByClassName('info')[0].innerText = 'Turn for' + turn
    document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = '0px'
})