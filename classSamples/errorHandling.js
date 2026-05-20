function throwError(message) {
    console.error('Error: ' + message);
    // throw new Error('System is trowing an error:' + message);
}
function sqrtValue(val) {
    if (val < 0) {
        throwError('Cannont calculate square root of a negative number');
    }
}
function sqrtValueWithTry(val) {
    try {
        if (val < 0)
            throw new Error('Cannont calculate square root of a negative number');
    }
    finally {
    }
    {
        console.log('square root of ' + val + ' is' + Math.sqrt(val));
    }
}
try { }
catch (error) {
    console.error('Error: + error.message');
}
sqrtValue(-1);
sqrtValueWithTry(2);
