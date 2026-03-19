import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { TextInput } from 'react-native';

export default function App() {
  const [clima, setClima] = useState(0);
  const [imagen, setImagen] = useState(require('./images/soleado.jpg'));
  const [mensaje, setMensaje] = useState("Soleado");
  const [mensaje2, setMensaje2] = useState("Hace un día perfecto para salir ");
  const [temperatura, setTemperatura] = useState(0);
  const [porcentaje, setPorcentaje] = useState(0);
  const [colorbarra,setColorbarra] = useState("#ea953f");
  const [ciudad, setCiudad] = useState("");

  const verClima = () =>{
    const climaAleatorio = Math.floor(Math.random() * 4);
    setClima(climaAleatorio);

    if(climaAleatorio == 0){
      setPorcentaje(100)
      setColorbarra("#ea953f")
    }else if(climaAleatorio == 1){
      setPorcentaje(75)
      setColorbarra("#7e8949")
    }else if(climaAleatorio == 2){
      setPorcentaje(50)
      setColorbarra("#4cbaa2")
    }else{
      setPorcentaje(25)
      setColorbarra("#0c0d5f")
    }
  }

  useEffect(()=>{
    if(clima==0){
      setImagen(require('./images/soleado.jpg'))
      setMensaje("Soleado")
      setMensaje2("Hace un día perfecto para salir");
      const tempAleatoria = Math.floor(Math.random() * (16)) + 25;
      setTemperatura(tempAleatoria);
    }else if(clima==1){
      setImagen(require('./images/cloudy.jpg'))
      setMensaje("Nublado")
       setMensaje2("El día está tranquilo y gris");
      const tempAleatoria = Math.floor(Math.random() * (11)) + 15;
      setTemperatura(tempAleatoria);
    }else if(clima==2){
      setImagen(require('./images/rainy.jpg'))
      setMensaje("Lluvioso")
       setMensaje2("No olvides tu paraguas");
      const tempAleatoria = Math.floor(Math.random() * (6)) + 10;
      setTemperatura(tempAleatoria);
    }else{
      setImagen(require('./images/storm.jpg'))
      setMensaje("Tormenta")
       setMensaje2("Mejor quédate en casa");
      const tempAleatoria = Math.floor(Math.random() * (11));
      setTemperatura(tempAleatoria);
    }
  },[clima]);
  return (
    <View style={styles.container}>

      {/*TITULO*/}
      <View style={styles.tituloContainer}>
        <Text style={styles.titulo}>Estado del clima</Text>
      </View>

      <View style={styles.containersecundario}>

          {/* BARRA DE ESTADO DE ANIMO */}
        <View style={styles.barrafondo}>
          <View style={[styles.barra,{height:`${porcentaje}%`,backgroundColor:colorbarra}]}>

          </View>

        </View>

        {/* CONTENEDOR PARA IMAGEN Y BOTONES*/}
        <View style={styles.container2}>
          <View style={styles.container21}>
          <TouchableOpacity 
          style={[styles.boton,{backgroundColor:"#89b572"}]}
          onPress={verClima}
          >
            <Text style={styles.textbotones}>Revisar clima</Text>
          </TouchableOpacity>  
          </View>
          
          {/* INPUT */}
          <View style={styles.inputContainer}>
            <Text>Escribe tu ciudad:</Text>
            <TextInput
              value={ciudad}
              onChangeText={setCiudad}
              placeholder="Ej. Querétaro"
              style={styles.input}
            />
            </View>

          {/* IMAGEN*/}
          <View style={styles.container22}>
            <Image
            style={styles.imagen}
            source={imagen}
            />
          </View>
        </View>

      </View>
      
      <View style={styles.fraseContainer}>
        <Text style={styles.frase}>{mensaje}</Text>
        <Text style={styles.frase}>{temperatura} grados</Text>
        <Text style={styles.frase}>{mensaje2}</Text>
      </View>

      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: '#fff',
    flexDirection:"column",
    justifyContent:"flex-start",
    marginTop:50,
  },
  containersecundario:{
    flexDirection:"row",
    height:600,
  },
  boton:{
    height:80,
    width:200,
    borderWidth:1,
    borderColor:"black",
    alignItems:"center",
    justifyContent:"center"
  },
  imagen:{
    resizeMode:"stretch",
    width:"100%",
    height:"100%",
  },
  textbotones:{
    fontSize:22,
  },
  barrafondo:{
    height:600,
    width: 30,
    backgroundColor:"#454945",
    borderRadius: 10,
    justifyContent:"flex-end"
  },
  barra:{
    height:600,
    width: 30,
    borderRadius: 10,
  },
  tituloContainer:{
    width:"100%",
    height:50,
  },
  titulo:{
    fontWeight:"bold",
    textAlign:"center",
    fontSize: 30,
  },
  fraseContainer:{
    width:"100%",
    height:90,
    justifyContent:"center",
    alignItems:"center",
  },
  inputContainer: {
  width: "100%",
  alignItems: "center",
  marginVertical: 10,
},

input: {
  borderWidth: 1,
  width: "80%",
  padding: 8,
  marginTop: 5,
  borderRadius: 5,
},
  frase:{
    textAlign:"center",
    fontSize: 20,
  },
  container2:{
    height:600,
    width:"100%",
    flexDirection:"column",
  },
  container21:{
    height:"25%",
    width:"100%",
    flexDirection:"row",
    justifyContent:"space-around",
    alignItems:"center",
  },
  container22:{
    height:"55%",
    width:"100%",
  },
});
