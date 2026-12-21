import './Lobby.css'
import { useState } from 'react'
import countryMap from '../../assets/maps/country.svg'
import regionMap from '../../assets/maps/region.svg'
import worldMap from '../../assets/maps/world.svg'

function Lobby({onBack}) {
    const [mode , setMode] = useState('country')
    return (
        <main className="lobby-menu">
            
            <header className="lobby-header">
                <h1 className="lobby-name">Новая партия</h1>

                <button className="button-back" onClick={onBack}>Назад</button>
                
                
            </header>

            <h2 className="lobby-section-title">Режим игры</h2>
            
            <section className="settings-lobby">

                <button className={mode === 'country' ? 'button selected' : 'button'} 
                onClick={() => setMode('country')}>
                    <img className='mode-map' src={countryMap} alt="Карта страны"/>
                    <span className='mode-label'>SHORT GAME</span>
                    <span className='mode-title'>Страна</span>
                    <span className='mode-description'>
                        Построй монополию в пределах одной страны.
                    </span>
                </button>

                <button className={mode === 'region' ? 'button selected' : 'button'}
                onClick={() => setMode('region')}>
                    <img className='mode-map' src={regionMap} alt="Карта региона"/>
                    <span className='mode-label'>MEDIUM GAME</span>
                    <span className='mode-title'>Регион</span>
                    <span className='mode-description'>
                        Установи экономическое господство в пределах целого региона.    
                    </span> 
                </button>


                <button className={mode === 'world' ? 'button selected' : 'button'}
                onClick={() => setMode('world')}>
                    <img className='mode-map' src={worldMap} alt="Карта мира"/>
                    <span className='mode-label'>LONG GAME</span>
                    <span className='mode-title'>Мир</span>
                    <span className='mode-description'>
                        Построй глобальную корпорацию и добейся монополии на мировом рынке.
                    </span>
                </button>

            </section>

            <footer className="lobby-footer">

                <button className="button-footer">
                    Начать игру
                </button>

            </footer>
        </main>
    )
}

export default Lobby