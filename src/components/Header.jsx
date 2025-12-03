import { FiBell } from 'react-icons/fi'
import './header.css'

function Header() {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <FiBell className="app-header__icon" aria-hidden="true" />
        <span className="app-header__title">Abnormal Log Alerts</span>
      </div>
    </header>
  )
}

export default Header


