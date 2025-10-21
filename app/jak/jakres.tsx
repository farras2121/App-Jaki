import { View, Text, Image, ScrollView } from 'react-native'
import React from 'react'
import tw from "twrnc";
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Fontisto } from '@expo/vector-icons';
import { Link } from 'expo-router';


const jakres = () => {
  return (
    <SafeAreaView>
    <ScrollView>
      <View style={tw`flex flex-row justify-between items-center p-4`}>
        <Text style={tw`text-10 font-bold mb-8 ml-4`}>
          JakRespons
        </Text>
      </View>
      <View style={tw`p-2 bg-gray-400 rounded-9 items-center flex flex-row mb-5 w-full`}>
        <AntDesign name='search1' style={tw`items-center`} size={20}></AntDesign>
        <Text style={tw`text-white ml-7 text-xl items-center font-bold`}>Nomor Laporan</Text>
      </View>
    <View style={tw`flex-row gap-2 mt-8`}>
          <View style={tw`w-[50%] h-[85] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/jalan1.jpg')} style={tw`w-[100%] h-[40] rounded-xl`}></Image>
              <View style={tw`p-2 bg-red-400 rounded-7 bottom-11 w-35 h-9 items-center justify-center self-center`}>
                <Link href={"/jak/jakres/aset1"}>
                <Text style={tw`text-white font-bold`}>Menunggu</Text>
                </Link>
              </View>
              <View style={tw`bottom-9 ml-2`}>
                 <Text style={tw`font-bold text-gray-500 mb-1`}>No. JK2329489289</Text>
              </View>       
                <View style={tw`bottom-9 ml-2`}>
                <Text style={tw`mt-2 font-bold mb-1`}>Permasalahan : Lampu penerangan di jalan</Text>
                <Text style={tw`mt-4 text-gray-500`}>Cilandak Barat </Text>
                <View style={tw`flex flex-row gap-2 `}>
                <Text style={tw`mt-4 text-gray-500`}>38 Menit yang lalu </Text>
                <Fontisto name='favorite' style={tw`mt-2 ml-7`} size={25}></Fontisto>
                </View>
              </View>
            </View>
          </View>

          <View style={tw`w-[50%] h-[85] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/jalan2.jpg')} style={tw`w-[100%] h-[40] rounded-xl`}></Image>
              <View style={tw`p-2 bg-red-400 rounded-7 bottom-11 w-35 h-9 items-center justify-center self-center`}>
                <Text style={tw`text-white font-bold`}>Menunggu</Text>
              </View>
              <View style={tw`bottom-9 ml-2`}>
                 <Text style={tw`font-bold text-gray-500 mb-1`}>No. JK2329489289</Text>
              </View>       
                <View style={tw`bottom-9 ml-2`}>
                <Text style={tw`mt-2 font-bold mb-1`}>Permasalahan : Beberapa hari yang lalu saya sudah</Text>
                <Text style={tw`mt-4 text-gray-500`}>Cilandak Barat </Text>
                <View style={tw`flex flex-row gap-2 `}>
                <Text style={tw`mt-4 text-gray-500`}>38 Menit yang lalu </Text>
                <Fontisto name='favorite' style={tw`mt-2 ml-7`} size={25}></Fontisto>
                </View>
              </View>
            </View>
          </View>

            </View>

            <View style={tw`flex-row mt-5 gap-2`}>
            <View style={tw`w-[50%] h-[85] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/banjir.jpg')} style={tw`w-[100%] h-[40] rounded-xl`}></Image>
              <View style={tw`p-2 bg-red-400 rounded-7 bottom-11 w-35 h-9 items-center justify-center self-center`}>
                <Text style={tw`text-white font-bold`}>Menunggu</Text>
              </View>
              <View style={tw`bottom-9 ml-2`}>
                 <Text style={tw`font-bold text-gray-500 mb-1`}>No. JK2329489289</Text>
              </View>       
                <View style={tw`bottom-9 ml-2`}>
                <Text style={tw`mt-2 font-bold mb-1`}>Permasalahan : Setiap hujan lebat selalu banjir</Text>
                <Text style={tw`mt-4 text-gray-500`}>Cilandak Barat </Text>
                <View style={tw`flex flex-row gap-2 `}>
                <Text style={tw`mt-4 text-gray-500`}>38 Menit yang lalu </Text>
                <Fontisto name='favorite' style={tw`mt-2 ml-7`} size={25}></Fontisto>
                </View>
              </View>
            </View>
          </View>

          <View style={tw`w-[50%] h-[85] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/jalan3.jpg')} style={tw`w-[100%] h-[40] rounded-xl`}></Image>
              <View style={tw`p-2 bg-red-400 rounded-7 bottom-11 w-35 h-9 items-center justify-center self-center`}>
                <Text style={tw`text-white font-bold`}>Menunggu</Text>
              </View>
              <View style={tw`bottom-9 ml-2`}>
                 <Text style={tw`font-bold text-gray-500 mb-1`}>No. JK2329489289</Text>
              </View>       
                <View style={tw`bottom-9 ml-2`}>
                <Text style={tw`mt-2 font-bold mb-1`}>Permasalahan : Lampu penerangan di jalan</Text>
                <Text style={tw`mt-4 text-gray-500`}>Cilandak Barat </Text>
                <View style={tw`flex flex-row gap-2 `}>
                <Text style={tw`mt-4 text-gray-500`}>38 Menit yang lalu </Text>
                <Fontisto name='favorite' style={tw`mt-2 ml-7`} size={25}></Fontisto>
                </View>
              </View>
            </View>
          </View>

          </View>
          </ScrollView>
          </SafeAreaView>
  )
}

export default jakres