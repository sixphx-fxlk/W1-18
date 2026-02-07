import {View, Text, Image, ScrollView} from 'react-native'

export default function App(){
  return(
    <ScrollView>
      {/* ส่วนโปร์ไฟล์ */}
      <View style={{flexDirection:"row", alignItems:"center"}}>
        <Image style={{width: 100, height: 100, borderRadius: 60, margin: 20}} source={{uri:"https://instagram.fbkk5-1.fna.fbcdn.net/v/t51.2885-19/511359672_17945108103006189_8252425547790230909_n.jpg?stp=dst-jpg_s150x150_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fbkk5-1.fna.fbcdn.net&_nc_cat=109&_nc_oc=Q6cZ2QH67bPh5kLmhXl0r-5aPfIseAVyzxLB2Xu1sZjfFSoj5b8pXYSwx3cWzTEGumqXvIg&_nc_ohc=UKUcrYtZ6QcQ7kNvwGKMUhX&_nc_gid=PG73QK7hANdm4IvYImIoWQ&edm=ALGbJPMBAAAA&ccb=7-5&oh=00_AfiORtW4FCiXwoFm6ANG1zTUalr_bjtml-bEwqvI1V6ojw&oe=6914A08C&_nc_sid=7d3ac5"}}/>

        <View>
          <Text style={{fontSize:18, fontWeight:"600"}}>sixphx_fxlk</Text>
          <Text><Text style={{fontWeight:"600"}}>12</Text> Post <Text style={{fontWeight:"600"}}>53</Text> Followers <Text style={{fontWeight:"600"}}>87</Text> Following </Text>
          <Text style={{fontWeight:"300"}}>和平ツ</Text>
          <Text style={{fontSize:14}}>ไม่มีอะไรหนาาาาาา</Text>
        </View>

      </View>

        {/* ไฮไลต์ */}
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:15}}>

          <View>
            <Image 
            source={require("./assets/pri.jpg")} 
            style={{width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor:"skyblue"}}/>
          <Text style={{textAlign:"center"}}>Private 🫠</Text>
          </View>

          <View>
            <Image 
            source={require("./assets/Halloween.webp")} 
            style={{width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor:"skyblue"}}/>
          <Text style={{textAlign:"center"}}>Halloween 🎃</Text>
          </View>

          <View>
            <Image 
            source={require("./assets/Megalodon.png")} 
            style={{width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor:"skyblue"}}/>
          <Text style={{textAlign:"center"}}>Megalodon 🐟</Text>
          </View>

          <View>
            <Image 
            source={require("./assets/Colossal dragon.webp")} 
            style={{width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor:"skyblue"}}/>
          <Text style={{textAlign:"center"}}>dragon 🐉</Text>
          </View>

          <View>
            <Image 
            source={require("./assets/Pro.jpg")} 
            style={{width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor:"skyblue"}}/>
          <Text style={{textAlign:"center"}}>🙂</Text>
          </View>

          <View>
            <Image 
            source={require("./assets/Moon.jpeg")} 
            style={{width: 80, height: 80, borderRadius: 40, borderWidth: 3, borderColor:"skyblue"}}/>
          <Text style={{textAlign:"center"}}>🌙</Text>
          </View>

        </ScrollView>

        {/* โพสต์ */}
        <View style={{flexDirection:"row", flexWrap:"wrap", gap:5, marginTop:20}}>
          <Image source={require("./assets/Food1.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Food2.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Food3.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/MK.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Item.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Party.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Travel.webp")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Cafe.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Eat.jpeg")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/EDL.webp")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/Grass.webp")} style={{width:"32%", height:200}}/>
          <Image source={require("./assets/KFC.jpeg")} style={{width:"32%", height:200}}/>
        </View>


    </ScrollView>
  )
} 