import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button, Card, TextInput } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { AppNavigation } from '../types/Navigation'

const Login = () => {

    const { navigate } = useNavigation<AppNavigation>()

    return (
        <View style={{ height: '100%', justifyContent: 'center', padding: 10 }}>
            <Card>
                <Card.Content style={{ gap: 10 }}>
                    <TextInput mode='outlined' keyboardType='email-address' label='Enter Email' placeholder='email@example@gmail.com' />
                    <TextInput mode='outlined' placeholder='**********' label='Enter Password' secureTextEntry />
                    <Button onPress={() => navigate('landing')} mode='contained-tonal'>Login</Button>
                </Card.Content>
            </Card>
        </View>
    )
}

export default Login

const styles = StyleSheet.create({})