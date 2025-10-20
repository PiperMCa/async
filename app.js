

//iife
//(() => { console.log("Hi") })()


const printDelayedMessage = async (seconds, message) => {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(message)
            resolve()
        }, seconds * 1000)
    })
}

(async () => {

/*const https = require("https")

const getJsonFrom = async url => {
    return new Promise(resolve => {
        https.get(url, (response) => {
            let body = ""

            response.on("data", data => body += data.toString())
            response.on("end", () => resolve(body))

        })
       fetch(url)
    })

} */

const response = await fetch("https://swapi.dev/api/films/1")
const data = await response.json()
//console.log(data)

await printDelayedMessage(1, "Hello")
await printDelayedMessage(2, "there!")
await printDelayedMessage(3, "How")
await printDelayedMessage(4, "are")
await printDelayedMessage(5, "you?")

}) ()