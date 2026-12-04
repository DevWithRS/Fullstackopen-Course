import { useState, useEffect } from 'react'
import axios from 'axios'
import personService from './services/persons'


const Filter = (props) => {
  return(
        <div>Search: 
          <input 
            value = {props.filter}
            onChange = {props.handleSearch}/>
        </div>)
}

const AddPersonForm = (props) => {
  return(     
      <form onSubmit={props.addPerson}>
          <div>
            name: <input 
              value = {props.newName}
              onChange ={props.handleNameChange} />
          </div>
          <div>
            number: <input
              value = {props.newNumber}
              onChange = {props.handleNumberChange}/>
          </div>
          <div>
            <button type="submit">add</button>
          </div>
        </form>)
}

const NumbersSection = (props) => {
  return(<div>
              <h2>Numbers: </h2>
              <ul>{props.personToShow.map(person => <li key = {person.name}>{person.name} - {person.number} <button onClick ={() => {props.removePerson(person.id)}}>Delete</button></li>)}</ul>
          </div>)
}

const App = () => {

  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    console.log('effect')
    personService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  }, [])


  const addPerson = (event) => {
    event.preventDefault()
    if (persons.some(person => person.name.toLowerCase() === newName.toLowerCase())) {
      if (window.confirm(`${newName} is already added to the phonebook, replace the old number with a new one?`)){
        const existing = persons.find(person => person.name.toLowerCase() == newName.toLowerCase())
        const updatedPerson = {
          id: existing.id,
          name: newName,
          number: newNumber,
        }
        personService
          .update(existing.id, updatedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(person => person.id === existing.id ? updatedPerson : person ))
          })
      }
      return
    }
    else {
      const personObject = {
        name: newName,
        number: newNumber,
      }
      personService
        .create(personObject)
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setNewName('')
          setNewNumber('')
        })
    }
  }

  const removePerson = (id) => {
    personService
      .remove(id)
      .then(removedPerson => {
        console.log('Removed', removedPerson.name)
        setPersons(persons.filter(person => person.id != id))})
  }

  const personToShow = persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const handleSearch = (event) => {
    setFilter(event.target.value)
  } 

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter filter = {filter} handleSearch = {handleSearch}/>
      <br/>
      <AddPersonForm addPerson = {addPerson} newName = {newName} handleNameChange = {handleNameChange} newNumber = {newNumber} handleNumberChange = {handleNumberChange}/>
      <NumbersSection personToShow = {personToShow} removePerson = {removePerson}/>
    </div>
  )
}

export default App