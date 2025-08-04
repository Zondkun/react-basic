import Button from './Button/Button'
import Modal from './Modal/Modal'
import {useEffect, useState} from "react";
import useInput from "../hooks/useInput.js";
export default function EffectSection() {
  const input = useInput()

  const [modal, setModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])

  useEffect(() => {
    async function fetchUsers () {
      setLoading(true)
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      setUsers(await response.json())
      setLoading(false)
    }

    fetchUsers()
  }, [])

  function openModal() {
    setModal((prev) => !prev)
  }
  return (
    <section>
      <h3>Effects</h3>
      <Button onClick={openModal}>Открыть информацию</Button>
      <Modal open={modal}>
        <h3>Hello from modal</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa deserunt ex molestias nisi totam veniam.</p>
        <Button isActive onClick={openModal}>Close Modal</Button>
      </Modal>
      {loading && <p>Loading...</p>}
      {!loading &&
        <>
          <input type="text" className={'control'} style={{marginTop: '20px'}} {...input}/>
          <ul>
            {users
              .filter(user => user.name.toLowerCase().includes(input.value.toLowerCase()))
              .map((user) => {
              return <li key={user.id}>{user.name}</li>
            })}
          </ul>
        </>}
    </section>
  )
}