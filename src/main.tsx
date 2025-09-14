import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import MemberDirectory from './Components/MemberDirectory.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MemberDirectory />
    {/*<App />*/}
  </StrictMode>,
)
