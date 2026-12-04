function separateAlphaNumeric(str) {
    let alphabets = '';
    let numbers = '';

    for (let char of str) {
        if (char >= '0' && char <= '9') {
            numbers += char;
        } else {
            alphabets += char;
        }
    }

    return [alphabets, numbers];
}

console.log(separateAlphaNumeric('john123'));