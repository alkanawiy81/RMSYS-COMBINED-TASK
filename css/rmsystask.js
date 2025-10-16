function combineunique(...arrays) { 
    let combined = []. concat(...arrays);
    let unique = combined.filter((value, index, self) => {
        return self.indexOf(value) === index;
    });
    let sorted = unique.sort((a, b) => a - b);
    return sorted;
}

console.log(combineunique([1, 2 , 3], [2, 3, 4], [4, 5, 6]));