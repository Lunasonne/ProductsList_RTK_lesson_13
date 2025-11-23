 import type { JSX } from 'react'
import './App.css'
import { Counter } from './features/counter/Counter'
import { UsersList } from './features/users/usersList'
import { ProductsList } from './features/products/productsList'

function App():JSX.Element {

  return (
    <div>  
    <Counter />
    <UsersList />
    <ProductsList/>
     </div>
  )
}

export default App