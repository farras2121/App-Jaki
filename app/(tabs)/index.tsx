import { Image, StyleSheet, Platform, ScrollView, View, Text, TouchableOpacity } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import tw from "twrnc";
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Feather, FontAwesome5, FontAwesome6, MaterialCommunityIcons } from '@expo/vector-icons';
import { Link, useNavigation } from 'expo-router';
export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
      <ScrollView>
        <View style={tw`flex flex-row justify-between items-center p-4`}>
          <Image source={require('../../assets/images/logo-jaki.png')} style={tw`w-45 h-25`} />

          <View style={tw`flex flex-row gap-4`}>
            <MaterialCommunityIcons name="line-scan" size={24} color="black" />
            <AntDesign name="customerservice" size={24} color="black" />
          </View>
        </View>

        <View style={tw`w-90 ml-7 justify-center bg-[#00008B] rounded-xl h-150px mt-2 shadow-md`}>
        </View>

        <View style={tw`w-90 ml-7 justify-between items-center flex flex-row bg-[#F8F8FF] rounded-xl h-50px mt-2 shadow-md`}>
          <View style={tw`flex flex-row items-center`}>
            <Text style={tw`text-xl font-bold ml-4`}>JakOne Pay</Text>
            <Text style={tw`text-lg text-blue-500 bg-blue-100 rounded-2 px-2 py-1 text-sm ml-4`}>Belum Aktif</Text>
          </View>

          <Text style={tw`ml-4 mr-4`}>
            <AntDesign name="right" size={24} color="black" />
          </Text>
        </View>


        <View style={tw`w-90 ml-7 rounded-xl h-170px mt-5`}>
          <View style={tw`flex justify-between flex-row w-90  rounded-xl h-80px `}>

            <Link href={"/jak/jakwar"}>
            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center  justify-center shadow-md`}>
                <Feather name="monitor" size={24} color="black" />
              </View>
              <Text>JakWarta</Text>
              </View>
            </Link>

            <Link href={"/jak/jakres"}>
            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl ml-2 items-center justify-center shadow-md`}>
                <MaterialCommunityIcons name="responsive" size={24} color="black" />
              </View>
              <Text>JakRespons</Text>
            </View>
            </Link>

            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center justify-center shadow-md`}>
                <FontAwesome6 name="plate-wheat" size={24} color="black" />
              </View>
              <Text>JakPangan</Text>
            </View>

            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center justify-center shadow-md`}>
                <AntDesign name="car" size={24} color="black" />
              </View>
              <Text>JakLingko</Text>
            </View>

          </View>
          <View style={tw`flex justify-between flex-row w-90 mt-3  rounded-xl h-80px `}>
            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center justify-center shadow-md`}>
                <Feather name="phone-call" size={24} color="black" />
              </View>
              <Text>JakSiaga</Text>
            </View>

            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center justify-center shadow-md`}>
                <AntDesign name="wifi" size={24} color="black" />
              </View>
              <Text>JakWifi</Text>
            </View>

            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center justify-center shadow-md`}>
                <MaterialCommunityIcons name="smoke" size={24} color="black" />
              </View>
              <Text>JakEmisi</Text>
            </View>

            <View>
              <View style={tw`h-15 w-15 bg-white rounded-2xl items-center justify-center shadow-md`}>
                <FontAwesome5 name="border-all" size={24} color="black" />
              </View>
              <Text style={tw`ml-2`}>Lainya</Text>
            </View>

          </View>
        </View>

        <View style={tw`w-90 ml-7 rounded-xl h-250px mt-2`}>
          <View>
            <Text style={tw`text-xl mt-4 font-bold`}>Ruang Ketiga</Text>
          </View>
          <View>
            <Text style={tw`text-sm text-gray-500`}>Jelajahi ruang publik favoritmu di Jakarta</Text>
          </View>

          <View style={tw`flex flex-row gap-3 mt-2 bg-white w-100% rounded-xl shadow-md`}>
            <Image source={require('../../assets/images/tebet.jpg')} style={tw`w-28 h-40 rounded-xl`} ></Image>
            <View>
              <Text style={tw`font-bold text-lg`}>Tebet Eco Park</Text>
              <Text style={tw`text-3 text-gray-500 `}>Tebet Eco Park adalah sebuah wilayah</Text>
              <Text style={tw`text-3 text-gray-500 `}>yang Terletak di kota Jakarta, Indonesia.
              </Text>

              <View style={tw`bg-blue-500 w-40 h-8 rounded-2 items-center justify-center ml-16 mt-14`}>
                <Text style={tw`text-white font-bold`}>Daftar Sekarang</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={tw`w-90 ml-7 flex flex-row justify-between rounded-xl h-70px mt-2`}>
          <View>
            <Text style={tw`text-1xl mt-2 font-bold`}>Jakarta Tanggap Covid-19</Text>
            <View>
              <Text style={tw`text-sm text-gray-500`}>Tetap aman,sehat dan produktif selama</Text>
              <Text style={tw`text-sm text-gray-500`}>masa pandemi Covid-19</Text>
            </View>
          </View>

          <View>
            <Text style={tw`text-sm mt-2 text-blue-500`}>Lihat Semua</Text>
          </View>

        </View>

        <View style={tw`flex-row gap-2`}>
          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/covid1.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Vaksinasi Covid-19</Text>
                <Text style={tw`text-xs text-gray-500`}>Daftar Dan Cek Jadwal Vaksinasi Covid-19 </Text>
              </View>
            </View>
          </View>

          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/covid1.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Data Cakupan Vaksin</Text>
                <Text style={tw`text-xs text-gray-500`}>Cek Dasbor Cakupan Vaksinasi Wilayah </Text>
              </View>

            </View>

          </View>

        </View>
        <View style={tw`flex-row gap-2`}>
          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/covid1.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Ketersediaan Tempat Tidur</Text>
                <Text style={tw`text-xs text-gray-500`}>Untuk Pasien Covid-19 Dan Non Covid-19 </Text>
              </View>
            </View>
          </View>

          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/covid1.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Tes Mandiri</Text>
                <Text style={tw`text-xs text-gray-500`}>Tes Corona Likelihood Matric </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={tw`w-90 ml-7 flex flex-row justify-between rounded-xl h-70px mt-10`}>
          <View>
            <Text style={tw`text-1xl mt-2 font-bold`}>Plus Jakarta</Text>
            <View>
              <Text style={tw`text-sm text-gray-500`}>Wadah Penggerak Kolaborasi, Ciptakan</Text>
              <Text style={tw`text-sm text-gray-500`}>Dampak Positif Bagi Semua</Text>
            </View>
          </View>

          <View>
            <Text style={tw`text-sm mt-2 text-blue-500`}>Lihat Semua</Text>
          </View>

        </View>

        <View style={tw`flex-row gap-2`}>
          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/jakarta2.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Kota Kolaborasi</Text>
                <Text style={tw`text-xs text-gray-500`}>Temukan Kolaborasi Antar Elemen Di Jakarta </Text>
              </View>
            </View>
          </View>

          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/kotajakarta.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Kata Kota</Text>
                <Text style={tw`text-xs text-gray-500`}>Media Berbagi Cerita & Gagasan Tentang Jakarta </Text>
              </View>

            </View>

          </View>

        </View>
        <View style={tw`flex-row gap-2`}>
          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/jakarta.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Media</Text>
                <Text style={tw`text-xs text-gray-500`}>Berbagai Rekam jejak Kolaborasi Plus Jakarta </Text>
              </View>
            </View>
          </View>

          <View style={tw`w-[50%] h-[60] rounded-xl p-4 `}>
            <View style={tw`bg-white rounded-xl shadow-md`}>
              <Image source={require('../../assets/images/jkt.jpg')} style={tw`w-[100%] h-[30] rounded-xl`}></Image>

              <View style={tw`p-2`}>
                <Text style={tw`mt-2 text-blue-500 mb-1`}>Merchandise</Text>
                <Text style={tw`text-xs text-gray-500`}>Koleksi Merchandise Khas Plus Jakarta Di Sini </Text>
              </View>
            </View>
          </View>
        </View>




      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});