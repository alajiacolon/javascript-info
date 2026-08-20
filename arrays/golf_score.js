// In the game of Golf, each hole has a par, meaning the average number of strokes a golfer is expected to make in order to sink the ball in the hole to complete the play. Depending on how far above or below par your strokes are, there is a different nickname.

//In this lab, you will write a function that converts the par and strokes to their nickname.

const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(par, strokes){
    switch(true){
        case (strokes == 1):
            return names[0]
        case (strokes <= (par - 2)):
            return names[1]
        case (strokes == (par - 1)):
            return names[2]
        case (strokes == par):
            return names[3]
        case (strokes == (par + 1)):
            return names[4]
        case (strokes == (par + 2)):
            return names[5]
        case (strokes >= (par + 3)):
            return names[6]
    }
}

console.log(golfScore(3, 2))