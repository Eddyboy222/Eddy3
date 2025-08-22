import React, {useState} from 'react'

function MyCar() {
    const [brand, setBrand] = useState("Ford");
    const [model, setModel] = useState("Mustang");
    const [year, setYear] = useState("1964");
    const [color, setColor] = useState("Red");
  return (
    <div>
        <h1>My {brand}</h1>
        <p>
            It is a {color} {model} from {year}.
        </p>
    </div>
  )
}

export default MyCar
