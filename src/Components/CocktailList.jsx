import React from 'react'
import { CocktailCard } from './CocktailCard'
import Wrapper from '../assets/wrappers/CocktailList'
export const CocktailList = ({ drinks }) => {
    if (!drinks) {
        return (
            <h4 style={{textAlign:'center'}}>No Matching cocktails are found...</h4>
        )
    }
    

    const formattedDrinks = drinks?.map((item) => {
        const {idDrink,strGlass,strDrinkThumb,strAlcoholic,strDrink} =item
        return {
            id: idDrink,
            name: strDrink,
            image: strDrinkThumb,
            glass: strGlass,
            info: strAlcoholic
            
        }
    })
  return (
      <Wrapper>
          {formattedDrinks?.map((drink) => (
              <CocktailCard key={drink.id} {...drink} />
          ))}

    </Wrapper>
  )
}

