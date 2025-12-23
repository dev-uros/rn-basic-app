import {useEffect, useState} from 'react'
import {StyleSheet, View, FlatList, Button} from 'react-native';
import {StatusBar} from "expo-status-bar";
import * as SystemUI from 'expo-system-ui';
import GoalItem from "./components/GoalItem";
import GoalInput from "./components/GoalInput";


export default function App() {
    useEffect(() => {
        SystemUI.setBackgroundColorAsync('#1e085a');
    }, []);
    const [modalIsVisible, setModalIsVisible] = useState(false);

    function startAddGoalHandler() {
        setModalIsVisible(true)
    }
    const [courseGoals, setCourseGoals] = useState([])

    function addGoalHandler(enteredGoalText) {
        setCourseGoals(currentCourseGoals => [...currentCourseGoals, {text: enteredGoalText, id: Math.random().toString()}])
        endAddGoalHandler();
    }

    function endAddGoalHandler(){
        setModalIsVisible(false)
    }

    function deleteGoalHandler(id){
        setCourseGoals(currentCourseGoals => {
            return currentCourseGoals.filter(goal => goal.id !== id)
        })
    }


    return (
        <>
        <StatusBar style="light"/>
        <View style={styles.appContainer}>
            <Button title="Add New Goal" color="#a065ec" onPress={startAddGoalHandler}/>
            <GoalInput onAddGoal={addGoalHandler} visible={modalIsVisible} onCancel={endAddGoalHandler}/>
            <View style={styles.goalsContainer}>
                <FlatList data={courseGoals} keyExtractor={(item, index)=> item.id} renderItem={itemData => {
                    return <GoalItem text={itemData.item.text} onDeleteItem={deleteGoalHandler} id={itemData.item.id} />
                }}/>
            </View>
        </View>
        </>
    );
}

const styles = StyleSheet.create({
    appContainer: {
        paddingTop: 50,
        paddingHorizontal: 16,
        flex: 1
    },

    goalsContainer: {
        flex: 5
    },
});
