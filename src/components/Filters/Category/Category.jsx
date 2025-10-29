import s from './Category.module.css'
export default function Category({name,handleClick,isActive}){
    return(
        <button onClick={handleClick} className={`${s.category} ${isActive ? s.active : ''}`}>{name}</button>
    )
}