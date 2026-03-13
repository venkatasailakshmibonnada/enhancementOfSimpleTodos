import {Component} from 'react'
import './index.css'

class TodoItem extends Component {
  state = {
    isEditing: false,
    editedText: '',
  }

  onClickEdit = () => {
    const {todoDetails} = this.props

    this.setState({
      isEditing: true,
      editedText: todoDetails.title,
    })
  }

  onChangeInput = event => {
    this.setState({editedText: event.target.value})
  }

  onClickSave = () => {
    const {editedText} = this.state
    const {todoDetails, updateTitle} = this.props

    updateTitle(todoDetails.id, editedText)

    this.setState({isEditing: false})
  }

  render() {
    const {todoDetails, deleteTodo} = this.props
    const {isEditing, editedText} = this.state

    const {id, title} = todoDetails

    return (
      <li className='todo-item'>
        {isEditing ? (
          <input type='text' value={editedText} onChange={this.onChangeInput} />
        ) : (
          <p>{title}</p>
        )}

        {isEditing ? (
          <button type='button' onClick={this.onClickSave}>
            Save
          </button>
        ) : (
          <button type='button' onClick={this.onClickEdit}>
            Edit
          </button>
        )}

        <button type='button' onClick={() => deleteTodo(id)}>
          Delete
        </button>
      </li>
    )
  }
}

export default TodoItem
