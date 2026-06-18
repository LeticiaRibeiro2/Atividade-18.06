import axios from "axios";
import {useEffect, useState } from "react";

import {View, Text, FlatList, StyleSheet, Image} from "react-native"



export default function App() {
const [rickandmorty, setRickandmorty] = useState([])

async function fetchRickandmorty() {
  try{
    const response = await axios.get("https://rickandmortyapi.com/api/character")

    setRickandmorty(response.data.results)
    console.log(response.data.results)
  }catch(error){
    console.log("Erro ao buscar personagens")
  }
}

useEffect(() => { 
  fetchRickandmorty()
}, [])


return(
<View style={styles.container}>
  <Text style={styles.text}>Lista dos rickandmort!</Text>
<FlatList
data={rickandmorty}
keyExtractor={(item) => String(item.id)}
renderItem={({item}) => (
  <View style={styles.card}>
<Text style={styles.name}>{item.name}</Text>
<Text style={styles.status}>{item.status}</Text>
<Text  style={styles.species}>{item.species}</Text>
<Text style={[styles.gender, {color: `${item.gender === "Male" ? "#99bfed" : "#f92525ff"}`}]}>{item.gender}</Text>
<Image source={item.image} style={styles.image}></Image>
  </View>
) }
/>
</View>


);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#020617",
  }, 

  text:{
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#71b40dff",
    textAlign: "center"
  },

  card:{
backgroundColor: "#0F172A",
padding: 15,
borderRadius: 20,
marginBottom: 20,
 alignItems:"center",
 justifyContent: "center"
  },

  name:{
    fontSize:  30,
    fontWeight: "bold",
    color: "#c9dbedff"
    
    

  },

  status:{
  margin: 5,
  fontSize: 25,
  fontWeight: "bold",
  color: "#4ADE80",
    

  },

  species:{
 fontSize: 20,
 fontWeight: "bold",
  color: "#94A3B8"
  },

  gender:{
 margin:10,
 fontSize: 20,
 fontWeight: "bold",
  color: "#99bfedff"
  },


  image:{
    width: 300,
    height: 350,
    borderRadius: 30,
   
  },

})


  