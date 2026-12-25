
import { createRoot } from 'react-dom/client'
import './index.css'

import AppRoute from './routes/AppRoute.jsx'
import { ContextProvider } from './context/Myshop.jsx'

createRoot(document.getElementById('root')).render(
<ContextProvider>
  <AppRoute/>
</ContextProvider>


)
