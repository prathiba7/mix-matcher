import React from 'react'
import { Link,Outlet,useNavigation} from 'react-router-dom'
import { NavBar } from '../Components/NavBar'

export const HomeLayout = () => {
  const navigation = useNavigation()
  const isPageLoading = navigation.state==='loading'
  return (
    <div>
      <NavBar />
      <section className='page'>
        {isPageLoading ? <div className='loading'/> :
          <Outlet />
        }
      </section>
       
    </div>
  )
}

