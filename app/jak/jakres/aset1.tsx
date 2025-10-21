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
        <Text style={tw`text-10 font-bold ml-4`}>Detail Laporan</Text>
      </View>
      <Image source={require('../../../assets/images/jalan1.jpg')} style={tw`w-full h-50 rounded-xl`}></Image>

      <View style={tw`flex-row gap-2 justify-end mx-3 mb-2 bottom-5`}>
                <View style={tw`bg-slate-200 h-10 w-10 items-center py-1 rounded-full`}>
                    <AntDesign name='like2' style={tw`text-xl`}/>
                </View>
                <View style={tw`bg-slate-200 h-10 w-10 items-center py-1 rounded-full`}>
                    <Fontisto name='favorite' style={tw`text-xl`}/>
                </View>
            </View>

      <View style={tw`mt-5`}>
                <Text style={tw`mx-3 text-sm font-semibold`}>Permasalahan:</Text>
                <Text style={tw`mx-3`}>Lampu Penerangan Jalan di sepanjang Jalan Taman Wijaya Kusuma 1 Cilandak Barat Jakarta Selatan Sejak Hari Senin tanggal 5 Desember 2022 hingga Malam ini Sekasa Tanggal 6 Desember 2022 kondisi MATI/Tidak Nyala dan Gelap.</Text>
            </View>

            <View>
                <Text style={tw`mx-3 text-sm font-semibold mt-5`}>Lokasi:</Text>
                <Text style={tw`mx-3`}>Jalan Taman Wijaya Kusuma 1, Gang menuju Jalan H. Mandor, Jalan Taman Wijaya Kusuma 3</Text>
            </View>

            <View>
                <Text style={tw`mx-3 text-sm font-semibold mt-5`}>Keterangan Tambahan:</Text>
                <Text style={tw`mx-3`}>Mohon di Petugas Terkai agar segera ditangani dan diperbaiki, karena kondisi Gelap dan Musim Hujan Rawan Tindak Kejahatan</Text>
            </View>
          </ScrollView>
          </SafeAreaView>
  )
}

export default jakres 