import "./tarjeta.css"

function Tarjeta (props){
  return(
    <div className="columna">
        <img src={props.foto}/>
        <h2 className="tit">{props.nombre}</h2>
        <h3>{props.profesion}</h3>
        <p>{props.descripcion} </p>
    </div>
    
  )
}

export default Tarjeta