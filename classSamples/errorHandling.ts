function throwError(message: string) {
    console.error('Error: ' + message);
    // throw new Error('System is trowing an error:' + message);
}

function sqrtValue(val: number){
if (val < 0) {
    throwError('Cannont calculate square root of a negative number');
}
}

function sqrtValueWithTry(val: number){

    try {
        if (val < 0)
            throw new Error('Cannont calculate square root of a negative number');
    }
    else{
        console.log('square root of ' + val + ' is' + Math.sqrt(val));
    }
} 
catch(error) {
    console.error('Error: + error.message');
}

 sqrtValue(-1);
 sqrtValueWithTry(2);