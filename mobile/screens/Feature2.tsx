import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar, Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Feature2 = () => {

    const { navigate } = useNavigation<AppNavigation>()

    return <>
        <View style={{
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            height: '100%',
            padding: 50
        }}>
            <View style={{ alignItems: 'center', gap: 20 }}>
                <Avatar.Image
                    size={200}
                    source={{ uri: 'https://i.pinimg.com/736x/08/5e/13/085e137d46fd37defce244633b38c00b.jpg' }}
                />
                <Text style={{ textAlign: 'center' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, repudiandae!</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                <Button onPress={() => navigate('fe1')} mode='outlined'>Prev</Button>
                <Button onPress={() => navigate('fe3')} mode='contained'>Next</Button>
            </View>
        </View>


    </>

}

export default Feature2

const styles = StyleSheet.create({})