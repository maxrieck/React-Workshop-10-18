import React, { useState, useContext, } from 'react'
import FormContext from './FormContext'
import { useNavigate } from 'react-router-dom'

const Form1 = () => {

    const {state, dispatch} = useContext(FormContext)

    const [newName, setNewName] = useState('')    
    const [newEmail, setNewEmail] = useState('')

    const navigate = useNavigate()


    const handleForm = (e) => {
        e.preventDefault()
        dispatch({type: 'ADD_INFO',
            payload: {
                name: newName,
                email: newEmail,
            }
         })        
         navigate('/form2')
    }


  return (
    <div>

        <form onSubmit={handleForm}>

            <input type="text"
                value={newName}
                onChange={e => setNewName(e.target.value)}            
            />

            <input type="text"
                value={newEmail}
                onChange={e => setNewEmail(e.target.value)}            
            />

            <button type='submit'>Next</button>
        </form>

    </div>
  )
}

export default Form1