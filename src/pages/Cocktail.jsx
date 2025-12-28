import React from 'react'
import { Link, useLoaderData,Navigate } from 'react-router-dom';
import axios from 'axios'
import Wrapper from '../assets/wrappers/CocktailPage';
import { useQuery } from '@tanstack/react-query';

  const singleurl   =
    'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i='
  
const fetchDrink = ({ id }) => {
  return {
    queryKey: ['cocktail', id],
    queryFn: async() => {
      const { data } = await axios.get(`${singleurl}${id}`)
      return data
    }
    }
  }
  export  const loader = (queryClient)=>async ({ params}) => {
    const { id } = params
    await queryClient.ensureQueryData(fetchDrink({id}))
     return {id}
  }



export const Cocktail = () => {
  const { id } = useLoaderData()
  const {data}=useQuery(fetchDrink({id}))
  if (!data) {
    return <Navigate to='/' />;
  }
  const singleDrink = data?.drinks[0]
  const {
    strDrinkThumb: image,
    strGlass: glass,
    strAlcoholic: info, 
    strCategory: category,
    strDrink: name,
    strInstructions:instrucation
  } = singleDrink
  
  const validIngredients = Object.keys(singleDrink)?.
    filter((item) => item.startsWith('strIngredient')
      && singleDrink[item] !== null).map((key) => singleDrink[key])



  return (
    <Wrapper>
      <header>
        <Link to='/' className='btn'>Back Home</Link>
        <h3>{name}</h3>
      </header>
      <div className='drink'>
        <img src={image} alt={name} className='img' />
        <div className='drink-info'>
          <p>
            <span className='drink-data'>name:</span>
            {name}
          </p>
          <p>
            <span className='drink-data'>Info:</span>
            {info}
          </p>
           <p>
            <span className='drink-data'>Category:</span>
            {category}
          </p>
           <p>
            <span className='drink-data'>Glass:</span>
            {glass}
          </p>
          <p>
            <span className='drink-data'>Instructions:</span>
            {instrucation}
          </p>
          <p>
            <span className='drink-data'>Ingredients:</span>
            {validIngredients?.map((item, index) => (
              
              <span className='ing' key={item}>
                {item}{index<validIngredients?.length-1 ?',':''}
              </span>
            ))}
          </p>


        </div>
      </div>


    
       
    </Wrapper>
  )
}


