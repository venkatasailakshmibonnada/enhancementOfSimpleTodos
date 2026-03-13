import {Component} from 'react'
import TodoItem from './components/TodoItem'
import './App.css'

const initialTodosList = [
  {id: 1, title: 'Book the ticket for today evening'},
  {id: 2, title: 'Rent the movie for tomorrow movie night'},
  {id: 3, title: 'Confirm the slot for the yoga session tomorrow morning'},
  {id: 4, title: 'Drop the parcel at Bloomingdale'},
  {id: 5, title: 'Order fruits on Big Basket'},
  {id: 6, title: 'Fix the production issue'},
  {id: 7, title: 'Confirm my slot for Saturday Night'},
  {id: 8, title: 'Get essentials for Sunday car wash'},
]

class App extends Component {
  state = {
    todosList: initialTodosList,
    inputValue: '',
  }

  onChangeInput = event => {
    this.setState({inputValue: event.target.value})
  }

  deleteTodo = id => {
    const {todosList} = this.state

    const filteredList = todosList.filter(each => each.id !== id)

    this.setState({todosList: filteredList})
  }

  updateTitle = (id, newTitle) => {
    const {todosList} = this.state

    const updatedList = todosList.map(each => {
      if (each.id === id) {
        return {...each, title: newTitle}
      }
      return each
    })

    this.setState({todosList: updatedList})
  }

  addTodo = () => {
    const {inputValue, todosList} = this.state

    if (inputValue.trim() === '') {
      return
    }

    const parts = inputValue.split(' ')
    const count = parseInt(parts[parts.length - 1])

    let newTodos = []
    let title = inputValue
    let number = 1

    if (!isNaN(count)) {
      number = count
      title = parts.slice(0, parts.length - 1).join(' ')
    }

    for (let i = 0; i < number; i++) {
      newTodos.push({
        id: todosList.length + i + 1,
        title: title,
      })
    }

    this.setState(prevState => ({
      todosList: [...prevState.todosList, ...newTodos],
      inputValue: '',
    }))
  }

  render() {
    const {todosList, inputValue} = this.state

    return (
      <div className='app-container'>
        <h1>Simple Todos</h1>

        <div className='add-container'>
          <input type='text' value={inputValue} onChange={this.onChangeInput} />
          <button type='button' onClick={this.addTodo}>
            Add
          </button>
        </div>

        <ul>
          {todosList.map(each => (
            <TodoItem
              key={each.id}
              todoDetails={each}
              deleteTodo={this.deleteTodo}
              updateTitle={this.updateTitle}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default App
