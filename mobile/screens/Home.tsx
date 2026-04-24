import { Dimensions, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { Button, Card, IconButton, TextInput } from 'react-native-paper'
import z from 'zod'
import { CREATE_TODO_REQUEST } from '../types/Todo'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { useAddTodoMutation, useGetTodosQuery, useLazyGetTodosQuery } from '../redux/todo.api'
import { env } from '../config/env'

const Home = () => {
    const [addTodo, { isLoading: addLoading }] = useAddTodoMutation()
    const [readTodo, { data, isLoading }] = useLazyGetTodosQuery()

    const schema = z.object({
        task: z.string().min(3),
        description: z.string().min(3),
        priority: z.string().min(3),
        user_id: z.number()
    }) satisfies z.ZodType<CREATE_TODO_REQUEST>


    const { control, setValue, handleSubmit, reset } = useForm({
        defaultValues: { user_id: 1 },
        resolver: zodResolver(schema)
    })

    const handleFormSubmit = async (todoData: CREATE_TODO_REQUEST) => {
        try {
            await addTodo(todoData).unwrap()
            console.log('todo add success')
            console.log(todoData)
        } catch (error) {
            console.log(error)
        }

    }

    useEffect(() => {
        readTodo()
    }, [])
    console.log(data)
    return <View style={{ margin: 10, flex: 1 }}>

        {/* <Card >  first way 1
            <Card.Content style={{ gap: 20 }}>
                <TextInput onChangeText={val => setValue('task', val)} mode='outlined' placeholder='Enter Your task' />
                <TextInput onChangeText={val => setValue('description', val)} mode='outlined' placeholder='Enter Your Description' />
                <TextInput onChangeText={val => setValue('priority', val)} mode='outlined' placeholder='Enter Your Priority' />
                <Button onPress={handleSubmit(handleFormSubmit)} mode='contained'>Add Task</Button>
            </Card.Content>
        </Card> */}


        {/* second way 2 */}


        <Card >
            <Card.Content style={{ gap: 20 }}>
                <Text>{env.LIVE_URL}</Text>
                {
                    ['task', "description", 'priority'].map((item: any) =>
                        <Controller
                            key={item}
                            name={item}
                            control={control}
                            render={({ field: { onChange, value } }) => <TextInput
                                onChangeText={onChange}
                                value={value} mode='outlined'
                                placeholder={`Enter Your ${item}`} />
                            } />)
                }

                <Button onPress={handleSubmit(handleFormSubmit)} mode='contained'>Add Task</Button>
            </Card.Content>
        </Card>

        <FlatList
            // style={{ marginBottom: 75 }}
            refreshControl={<RefreshControl refreshing={isLoading} onRefresh={readTodo} />}
            data={data?.result}
            renderItem={({ item }) => <Card style={{ margin: 10, backgroundColor: item.complete ? 'green' : '' }}>
                <Card.Title title={item.task} />
                <Card.Content style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <View>
                        <Text>{item.description}</Text>
                        <Text>{item.priority}</Text>
                    </View>
                    <View style={{ flexDirection: 'row' }}>
                        <IconButton icon='check' mode='contained' />
                        <IconButton icon='pencil' mode='contained' />
                        <IconButton icon='trash-can' mode='contained' />
                    </View>
                </Card.Content>
            </Card>}
            keyExtractor={item => item?._id as unknown as string}
        />
    </View>

}

export default Home

const styles = StyleSheet.create({})