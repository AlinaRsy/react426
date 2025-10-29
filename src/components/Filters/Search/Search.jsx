export default function Search({handleChange}){
    return(
        <input onChange={handleChange} type="text" placeholder="Поиск..."
        style={{
            padding: "0.6rem",
            border: '1px solid #ccc',
            width: '30%',
            fontSize: '15px'
        }}
        />
    )
}