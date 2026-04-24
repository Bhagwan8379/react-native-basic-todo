import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button, Card, TextInput } from 'react-native-paper'
import z from 'zod'
import { CREATE_TODO_REQUEST } from '../types/Todo'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAddTodoMutation, useGetTodosQuery } from '../redux/todo.api'

const Home = () => {
    const [addTodo, { isLoading: addLoading }] = useAddTodoMutation()
    const { data } = useGetTodosQuery()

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
        } catch (error) {
            console.log(error)
        }

    }


    return <View style={{ margin: 10, justifyContent: 'center', height: '100%' }}>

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


    </View>

}

export default Home

const styles = StyleSheet.create({})