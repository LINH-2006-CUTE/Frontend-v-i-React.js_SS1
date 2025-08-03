function sort(words) {
    let result = {};
    
    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let key = word.split('').sort().join('');
        if (!result[key]) {
            result[key] = [];
        }

        result[key].push(word);
    }

    return Object.values(result);
}

let input = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(sort(input));
