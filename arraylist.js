let f = -1
let e = -1
let len = 5

//  -1 here means empty
let arr = [-1, -1, -1, -1, -1]
// [12, 23, 11, 2, 2]
// [12, 21, 23, -1, -1]
// [12, 21, -1, -1, -1] -> [-1, 12, 21, -1, -1] -> [NV, 12, 21, -1, -1]

// [12, -1, -1, -1, -1] 
// [-1, -1, -1, -1, -1] f = -1, e = -1

function isEmpty(){
    return f === -1 && e === -1;
}
function isFull(){
    return f === 0 && e === 4;
}

function insertAtEnd(num){
    // full()
    if(isFull()){
        console.log("CAN'T ADD TO FULL ARRAY");        
    }
    else if (isEmpty()){
        f++
        e++
        arr[e] = num
    }
    else{
        e++;
        arr[e] = num
    }
}

function deleteAtEnd(){
    if(isEmpty()){
        console.log("CAN'T DELETE FROM EMPTY ARRAY");        
    }
    else if(e == 0){ // last value to delete
        arr[e] = -1
        e--
        f--
        // make your array empty again
    }
    else{
        arr[e] = -1 // make it empty
        e--
    }

}

// [1, 2, 3, -1, -1] -> [1, 1, 2, 3, -1] -> [4, 1, 2, 3, -1]

// [4, -1, -1, -1, -1]
// [4, 12, -1, -1, -1]  -> [4, 4, 12, -1, -1]

//[1,2,6,-1,-1] f = 0, e = 2
function rightShift(start = f,stop = e){
    for (let i = stop + 1; i > start; i--) {
        arr[i] = arr[i-1]
    }
}

function insertAtStart(num){
    if(isFull()){
        console.log("CAN'T ADDED MORE VALUE");        
    }
    else if (isEmpty()){
        f++
        e++
        arr[f] = num
    }
    else{
        rightShift()
        arr[f] = num
        e++
    }
}
// [1, 2, 6, -1, -1]
// deleteAtStart()
// insertAtIndex(idx, num)
// deleteAtIndex(idx)

//[1, 2, 6, -1, -1] f = 0, e = 2
//[-1,2,6,-1,-1]
//[2,6,-1,-1,-1]//
function leftshift(){
    for(let i = f; i < e;i++){
        arr[i] = arr[i+1]
    }
    arr[e] = -1
    e--
}

function deleteAtStart(){
    if(isEmpty()){
        console.log("cannot delete from empty Array");
    }else{
        arr[f] = -1
        leftshift()
    }
}

//[1,2,3,4,-1] //inserting at 2, e = 4, f = 0
function insertAtIndex(idx,num){
    if(isFull()){
        console.log("array full");
    } else {
        
        rightShift(idx,e)  
        
        arr[idx] = num
        e++
    }
}

//[1,2,3,-1,-1]
function deleteAtIndex(idx){
    if(isEmpty()){
        console.log("array empty");
    }else{
        for(let i = f; i < e;i++){
            arr[i] = arr[i+1]
        }
    }
}

// TEST YOUR DS
console.log(arr)
insertAtEnd(1)
console.log(arr)
insertAtEnd(2)
console.log(arr)
insertAtEnd(3)
console.log(arr)
insertAtEnd(4)
console.log(arr);
insertAtIndex(2,199)
console.log(arr);
insertAtEnd(1111)
console.log(arr)

