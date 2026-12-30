
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './routes/AppRoutes.jsx'
import { Provider } from 'react-redux';
import { myStore } from './app/store.jsx';
 import { ToastContainer, toast } from 'react-toastify';
createRoot(document.getElementById('root')).render(
    <Provider store={myStore}>
         <AppRoutes />
         <ToastContainer/>
    </Provider>


)
