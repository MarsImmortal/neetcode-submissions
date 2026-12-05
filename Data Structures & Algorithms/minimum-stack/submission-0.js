class MinStack{
    constructor(){
        this.stack = [];
        this.minStack = [];
    }
    //push a value in stack
    push(val){
        this.stack.push(val);
        val = Math.min(val, this.minStack.length === 0 ? val: this.minStack[this.minStack.length-1])
        this.minStack.push(val);
    }
    //remove the topmost element
    pop(){
        this.stack.pop();
        this.minStack.pop();
    }
    // return the top most element 
    top(){
        return this.stack[this.stack.length -1];
    }
    // return the element with the least val
    getMin(){
        return this.minStack[this.minStack.length -1];
    }
}
