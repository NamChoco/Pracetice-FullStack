function grade(n) {
    try {
        if (n <= 0 && n >= 100){
            throw {message: "n is not 0-100"}
        }else if (n === null){
            throw {message: "n is NULL"}
        }
        else if (n === undefined){
            throw {message: "n is Undefind"}
        }

        let chr = ""
        if (n >= 80 && n <= 100) {
            chr = "A"
        } else if (n >= 70 && n <= 79) {
            chr = "B"
        } else if (n >= 60 && n <= 69) {
            chr = "C"
        } else if (n >= 50 && n <= 59) {
            chr = "D"
        } else if (n >= 0 && n <= 49) {
            chr = "F"
        }
        return chr
    } catch (err) {
        return err.message
    }

}
console.log(grade(50))
console.log(grade(65))
console.log(grade(85))
console.log(grade(99))
console.log(grade(null))
console.log(grade(undefined))
