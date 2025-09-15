// console.log("Testing our first tsx file");

// let name : string = "sachin";
// name = "sachin sharma";
// console.log(name.toUpperCase());

// const arr : number[] = [1,2,3,4,5];
// arr.push(6);
// console.log(arr.length)

// const booleanArray : Array<boolean> = [true, true, false];
// console.log(booleanArray.length)

// type unknown

// function processValue(input: unknown) : string {
//     if(typeof input === 'string'){
//         return (`The value is a string ${input}`)
//     }else if(typeof input === 'number') {
//         return (`the value is a number ${input}`)
//     }else{
//         return (`The value is unknown types`)
//     }
// }

// console.log(processValue("Sachin"))
// console.log(processValue(4))
// console.log(processValue(true))

// Rest parameter

// function combineWords ( ...words:string[]) : string{
//     return words.join(" ");
// }

// console.log(combineWords("This","is","Sachin","Sharma"))

// function createStudent (data:{id:number, name: string}) :void {
//     console.log(`welcome ${data.name} your id is ${data.id}`)
// }

// createStudent({id:1, name:"sachin"})

function reversedArray<T> (arr: T[]):T[] {
    return arr.reverse();
}

console.log(reversedArray<number>([1,2,3]))