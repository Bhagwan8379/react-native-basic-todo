import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Avatar, Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Feature3 = () => {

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
                    source={{ uri: 'https://i.pinimg.com/736x/59/c0/f5/59c0f5cb8a7facbf8a6b762d6f951492.jpg' }}
                />
                <Text style={{ textAlign: 'center' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium, repudiandae!</Text>
            </View>
            <View style={{ flexDirection: 'row', width: '100%' }}>
                <Button
                    style={{ width: '100%' }}
                    onPress={() => navigate('login')}
                    mode='outlined'>Get Started</Button>
            </View>
        </View>


    </>

}

export default Feature3

const styles = StyleSheet.create({})