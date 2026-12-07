import { data } from './data.mjs'

const dataEntries = Object.entries(data.reduce((obj, number) => {
    if (obj[number]) {
        obj[number] = obj[number] + 1
    } else {
        obj[number] = 1
    }
    return obj
}, {}))

const result = dataEntries.sort(([, a], [, b]) => b - a)
    .slice(dataEntries.length - 3, dataEntries.length)
    .map((entrie) => entrie[0])
    .reduce((acc, number) => acc * number)

console.log(result)