function pyramidSwup(n){
    for (let i = 1; i <= n; i++) {
        let chr = '';
        for (let j = 1; j <= i; j++){
            chr += j;
        }
        console.log(chr)
    }
}

function pyramidSwap(n){
    for (let i = n ; i >= 1; i--){
        let chr = '';
        for (let j = i ; j >= 1; j--){
            chr += j;
        }
        console.log(chr)
    }
}

function draw(n, orderBy){
    switch (orderBy) {
        case "asc":
            pyramidSwup(n)
            break;
        case "desc":
            pyramidSwap(n)
            break;
    }
}

// draw(7, "asc")
draw(7, "desc")

