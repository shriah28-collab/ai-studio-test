import {useState} from 'react';
import './app.css';
export default function App(){
  const [quantity,setQuantity]=useState(1);
  return <main className="cart"><h1>Cart test</h1><p>Notebook · 5 SAR</p><div className="controls"><button id="remove" type="button" onClick={()=>setQuantity(q=>Math.max(0,q-1))}>Remove</button><strong id="quantity">{quantity}</strong><button id="add" type="button" onClick={()=>setQuantity(q=>q+1)}>Add</button></div><button id="reset" type="button" onClick={()=>setQuantity(0)}>Clear cart</button><p>Total: <strong id="total">{quantity*5} SAR</strong></p></main>;
}
