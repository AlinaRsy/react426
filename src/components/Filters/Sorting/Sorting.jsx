export default function Sorting({sorting,handleSorting}){
    return(
        <select onChange={handleSorting} style={{
            border: '1px solid #ccc',
            borderRadius:'4px',
            fontSize:'inherit',
            padding:'0.6rem'
        }} value={sorting}>
            <option value="default">По умолчанию</option>
            <option value="toMax">Сначала дешевле</option>
            <option value="toMin">Сначала дороже</option>
        </select>
    )
}