import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import usersReducer from "../features/users/usersSlice";
import productsReduser from "../features/products/productsSlice"



//→ Импортируем configureStore — простой способ создать store.
export const store = configureStore({
    reducer: {
        counter: counterReducer,
        users: usersReducer,
        products: productsReduser
    }
})

// Типы для useSelector и useDispatch

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
// → Создаём типы для селектора и диспатчера, чтобы использовать в TS-компонентах.

// configureStore() — это функция, внутри которой уже написана логика: 
// создание store, запуск reducers, подключение middleware (например, DevTools), прослушивание dispatch

// store.getState — это функция (метод объекта store), которая возвращает текущий state (весь объект состояния Redux).
// typeof store.getState — это тип этой функции (тип: () => { counter: ..., sandwich: ..., users: ... }).
// ReturnType<T> — встроенный условный тип TypeScript. Он берёт тип функции T и возвращает тип её возвращаемого значения.
// ReturnType<typeof store.getState> — это тип значения, которое возвращает getState, то есть тип всего глобального состояния Redux.
// Мы называем его RootState, и дальше используем его для типизации селекторов и других частей кода.
// RootState и AppDispatch — не зарезервированные слова.

//store.dispatch — это функция. typeof store.dispatch — это тип этой функции (какие аргументы она принимает и что возвращает).
// Если у тебя подключён thunk-middleware, то dispatch умеет принимать не только plain actions, но и thunk-функции — и TypeScript это учитывает в типе.
