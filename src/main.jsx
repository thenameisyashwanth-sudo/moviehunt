import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom'; 

import 'bootstrap/dist/css/bootstrap.min.css';
import '../fontawesome-free-6.7.2-web/css/all.min.css';
import $ from 'jquery';
import Popper from 'popper.js';
window.$ = $;
window.jQuery = $;
window.Popper = Popper;
import 'bootstrap';

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
);
