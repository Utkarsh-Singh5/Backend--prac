const event=require("events");
const EventEmitter = new EventEmitter;
const Eventhandler=()=>{
    console.log("start pre pizza");
};
EventEmitter.on("order pizza",()=>{
    console.log("order recieved");
});
EventEmitter.emit(order_pizza);