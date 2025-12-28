import { createBrowserRouter, RouterProvider,Outlet } from 'react-router-dom'
import {HomeLayout,Error,About,Landing,NewsLetter,Cocktail} from '../src/pages'
import { loader as landingLoader } from '../src/pages/Landing'
import { loader as cocktailLoader } from '../src/pages/Cocktail'
import {action as newsLetterAction} from '../src/pages/NewsLetter'
import { SinglePageError } from './pages/SinglePageError';
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:1000*60*5
    }
  }
})
const routes = createBrowserRouter([{
  path: '/',
  element: <HomeLayout />,
  errorElement:<Error/>,
   children: [
     {
       index: true,
       loader: landingLoader(queryClient),
       errorElement: <SinglePageError/>,
       element: <Landing />,
      },
      {
        path: 'cocktail/:id',
        errorElement: <SinglePageError />,
        loader: cocktailLoader(queryClient),
        element: <Cocktail />,
      },
      {
        path: 'newsletter',
        action: newsLetterAction,
        element: <NewsLetter />,
      },
      {
        path: 'about',
        element: <About/>,
      },
    ],
  }
])

const App = () => {
  return (
    <QueryClientProvider client={queryClient} >
      <RouterProvider router={routes}></RouterProvider>
      <ReactQueryDevtools initialIsOpen />
    </QueryClientProvider>
  );
};
export default App;
