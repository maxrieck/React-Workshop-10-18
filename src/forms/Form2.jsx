import React, { useState, useContext, } from 'react'
import FormContext from './FormContext'
import { useNavigate } from 'react-router-dom'
import DatePicker from 'react-multi-date-picker';


const Form2 = () => {

    const {state, dispatch} = useContext(FormContext)

    const [dates, setDates] = useState([])

    const navigate = useNavigate()


    const handleForm = (e) => {
        e.preventDefault()
        dispatch({type: 'ADD_INFO',
        payload: {
          dates: dates
        }
      })
      navigate('/form3')
      
    }


  return (

    <div>

        <form onSubmit={handleForm}>

            <DatePicker 
            multiple
            value={dates}
            onChange={setDates}
            placeholder='Select multiple dates'            
            />

            

            <button type='submit'>Next</button>

        </form>

    </div>

  )
}

export default Form2