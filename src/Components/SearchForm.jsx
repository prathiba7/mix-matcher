import React from 'react'
import { Form, useNavigation } from 'react-router-dom'
import Wrapper from '../assets/wrappers/SearchForm'
export const SearchForm = ({searchTerm}) => {
  const navigation = useNavigation()
  const isSearching =navigation.state==='submitting'
  return (
    <Wrapper>
      <Form className='form' >
        <input
          type='search'
          name='search'
          defaultValue={searchTerm}
          className='form-input'
          disabled={isSearching}
        />
        <button className='btn'>{isSearching ? 'Searching...' : 'Search'}</button> 
    </Form>
      </Wrapper>
  )
}


