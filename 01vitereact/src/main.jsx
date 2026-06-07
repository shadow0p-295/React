import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import React from 'react'

import App from './App.jsx'
const anotherelement=(
  <a href="https://google.com" target="_blank">VIsit google</a>
)
const anotheruser="abc"
const reactElement=React.createElement('a',{href:'https://google.com',target:'_blank'},'Click me to visit Google',anotheruser)

createRoot(document.getElementById('root')).render(
  reactElement
) 
