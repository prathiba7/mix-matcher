import React from 'react'
import { Link, useRouteError } from 'react-router-dom';
import Wrapper from '../assets/wrappers/ErrorPage'
import img from '../assets/not-found.svg'
export const Error = () => {
  const error = useRouteError()
  if (error.status === 404) {
    return (
      <Wrapper>
        <div>
          <img src={img} alr="Not-found"/>
          <h3>Oh no!</h3>
          <p>We can't seem to find page you are looking for</p>
          <Link to='/'>Back Home</Link>
        </div>
      </Wrapper>
    )
  }
  return (
    <div>
          <h1>Something went wrong</h1>
            <Link to="/">BackHome</Link>
    </div>
  )
}

