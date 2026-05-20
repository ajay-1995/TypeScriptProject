let scores: number[] = [25, 35,45, 50,75, 80, 90, 100]

scores.forEach((score, index) =>{
console.log('Element at index ${index}: ${score}');
console.log('Element at index ${index}: ${score}`);
});

for (let i = 0; i< scores.length; i = i + 2){
    console.log(`Element at index ${i}: ${scores[i]}`);

}
for (letscoreof scores){
    console.log(score)
}

var hasHighScore = scores.some(score =>score > 100);
console.log('Has any score above 100?' + hashHighScore);