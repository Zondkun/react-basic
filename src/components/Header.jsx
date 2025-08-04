import logo from '/logo-name.svg'
import {useEffect, useState} from 'react'
import styles from './Header.module.css'

export default function Header() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])


  return (
    <header>
      <img className={styles} src={ logo } alt={'Sun'}/>
      <span>Время сейчас: { time.toTimeString() }</span>
    </header>
  )
}