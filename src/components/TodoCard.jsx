import { useContext, useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap"
import { TodoContext } from "../contexts/TodoContext";

export default function TodoCard({ todo }) {
    const completed = todo.completed
    const border = completed ? "success" : "danger";
    const [timer, setTimer] = useState(0)
    const [timerInterval, setTimerInterval] = useState(null)
    const setTodos = useContext(TodoContext).setTodos

    const startTimer = () => {
        if (timerInterval === null) {
            const intervalId = setInterval(() => {
                setTimer((prevTimer) => prevTimer + 1)
            }, 1000)
            setTimerInterval(intervalId)
        }
    }

    const pauseTimer = () => {
        clearInterval(timerInterval)
        setTimerInterval(null)
    }

    const resetTimer = () => {
        clearInterval(timerInterval)
        setTimerInterval(null)
        setTimer(0)
    }

    const deleteTodo = () => {
        setTodos((prevTodos) =>
            prevTodos.filter((prevTodos) => prevTodos.id !== todo.id))
    }

    useEffect(() => {
        return (() => { clearInterval(timerInterval) })
    }, [timerInterval])

    return (
        <>
            <Card border={border} className="my-3">
                <Card.Header>{!completed && "Not"} completed</Card.Header>
                <Card.Body>
                    <Card.Title>{todo.title}</Card.Title>
                    <Card.Text>{todo.description}</Card.Text>
                    <p>Timer: {timer} seconds</p>
                    <Button onClick={startTimer}>
                        <i className="bi bi-play"></i>
                    </Button>
                    <Button onClick={pauseTimer} className="mx-2">
                        <i className="bi bi-pause-fill"></i>
                    </Button>
                    <Button onClick={resetTimer} className="mx-2">
                        <i className="bi bi-arrow-clockwise"></i>
                    </Button>
                    <Button href={`todo/${todo.id}`} className="mx-2" variant="info">
                        <i className="bi bi-pencil-square"></i>
                    </Button>
                    <Button onClick={deleteTodo} className="mx-2" variant="danger">
                        <i className="bi bi-trash3"></i>
                    </Button>
                </Card.Body>
            </Card>
        </>
    )
}