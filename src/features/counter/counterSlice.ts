import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
value: number;
}
const initialState: CounterState = {
    value:0
}
export const counterSlice = createSlice({
name:"counter", // имя кусочка состояния, Redux Toolkit сам создаёт типы action на основе этого имени.
initialState,     //→ Подключаем начальное состояние.
reducers: {       //→ Раздел, где мы описываем функции, которые изменяют состояние.
                  // Каждый reducer автоматически создаёт action.
increment(state) {
    state.value += 1;
},
decrement(state){
    state.value -= 1;
},
  // action.payload — это число, которое передаётся в action.
incrementByAmount (state, action: PayloadAction<number>){ // → reducer с параметром.
    state.value += action.payload; //dispatch(incrementByAmount(-1));
    
},},});
export const { increment, decrement, incrementByAmount } = counterSlice.actions; 
// counterSlice.actions  объект с автоматически созданными action creators
    // → Отсюда приходят готовые action creators, которые можно сразу диспатчить.
export  default  counterSlice.reducer;
// → Экспортируем reducer, чтобы подключить его в store.

// Redux Toolkit автоматически создаёт объект actions внутри counterSlice.
// В нём содержатся action creators — функции, которые создают actions для каждого reducer.