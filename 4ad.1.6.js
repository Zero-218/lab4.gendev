const m = max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);

function max(arr) {
    return Math.max(...arr.flat());
}


console.log(m)