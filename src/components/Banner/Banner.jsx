import { useState } from 'react'
import Button from '../Button/Button'
import s from './Banner.module.css'
export default function Banner(){
    let [count, setCount] = useState(0);
    return(
        <div className={s.banner}>
            <h1 className={s.title}>Главный заголовок страницы</h1>
            <button onClick={()=>setCount(count+=1)}>Click {count}</button>
            <p className={s.text}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda dolorum impedit cum at. Placeat impedit laboriosam repellendus error aperiam rerum maiores distinctio voluptates, obcaecati dolorum sequi quasi non fugit modi eum.</p>
            <Button text='Подробнее о компании'/>
        </div>
    )
}