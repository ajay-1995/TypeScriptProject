//console.log("start")

//setTimeout(() => {
 //   console.log('inside set timeout')
//},2000)

//console.log("End")

//1. Using callback
console.log('start')
function fetchData(callback) {
    setTimeout(() => {
        console.log('Data Fetched')
        callback()
        console.log('Data is Fetched')
    }, 4000)
}
fetchData(() => {
    console.log('Now continue after data fetch')
})
console.log('end')
