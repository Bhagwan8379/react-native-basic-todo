import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar, Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Feature1 = () => {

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
                    source={{ uri: 'https://i.pinimg.com/736x/d7/3f/43/d73f43e9609df71bfb31a04226d1b4a8.jpg' }}
                />
                <Text style={{ textAlign: 'center' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, repudiandae!</Text>
            </View>
            <View style={{ flexDirection: 'row', width: '100%', justifyContent: 'space-between' }}>
                <Button mode='contained' onPress={() => navigate('landing')}>Skip { }</Button>
                <Button mode='contained' onPress={() => navigate('fe2')}>Next  { }</Button>

            </View>
        </View>


    </>

}

export default Feature1

const styles = StyleSheet.create({})