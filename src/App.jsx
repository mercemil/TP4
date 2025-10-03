import React from 'react'
import Tarjeta from './components/tarjeta/Tarjeta'
import fotos from './assets/fotos'


function App() {


  return (
    <div className='ppal'>

      <div>
        <h1> INOLVIDABLES </h1>
      </div>
               

      <div className='contenedor'>
        <Tarjeta
          foto={fotos.laika}
          nombre="LAIKA"
          profesion="Astronauta"
          descripcion="Fue la primera perra que viajó al espacio en 1957, en una misión soviética."
        />

        <Tarjeta
          foto={fotos.chonino}
          nombre="CHONINO"
          profesion="Policía"
          descripcion=" Un ovejero alemán de la Policía Federal Argentina que, durante un asalto en los años 70 u 80, mordió el bolsillo del delincuente y permitió su identificación. "
        />

        <Tarjeta
          foto={fotos.hachiko}
          nombre="HACHIKO"
          profesion="Perro de compañía"
          descripcion="Un Akita Inu japonés que, tras la muerte de su dueño en 1925, esperó a su amo en la estación de tren durante casi una década, convirtiéndose en un símbolo mundial de lealtad."
        />


        <Tarjeta
          foto={fotos.togoybalto}
          nombre="TOGO Y BALTO"
          profesion="Perros de trineo"
          descripcion="En 1925, lideraron un equipo de perros de trineo en la entrega de suero para detener una epidemia de difteria en la ciudad de Nome, Alaska."
        />

        <Tarjeta
          foto={fotos.keto}
          nombre="KETO"
          profesion="Perro de compañía"
          descripcion="Amigo del barrio, fiel, aventurero, libre y alegre. El perro color canela más hermoso del mundo, fue argentino. Fue adoptado y vivió feliz 17 años."
        />

        <Tarjeta
          foto={fotos.lampo}
          nombre="LAMPO"
          profesion="Perro de compañía"
          descripcion="Un perro italiano de los años 50 que aprendió a viajar en trenes por sí mismo para visitar a su familia y regresaba a su estación después de ser llevado lejos."
        />
      </div>


    </div>

    
  )
}

export default App



