import Button from './Button/Button'
import {useState, useRef} from "react";

function MyComponent() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus(); // доступ к нативному DOM элементу
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Фокус</button>
    </div>
  );
}

function StateVsRef() {
  const [value, setValue] = useState('')

  return (
    <div>
      <h3>Input value: {value}</h3>
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        className={'control'}/>
    </div>
  )
}

export default function FeedbackSection() {
  const [form, setForm] = useState({
    name: 'Bobus',
    reason: 'help',
    hasError: false,
  })

  function handleNameChange(event) {
    // Важно помнить, что name еще не обновлен, пока не закончился текущий цикл работы
    setForm((prev)=> ({
      ...prev,
      name: event.target.value,
      hasError: event.target.value.trim().length === 0,
    }))
  }

  return (
    <section>
      <h3>Обратная связь</h3>

      <form action="">
        <label htmlFor="name">ваше имя</label>
        <input
          type="text"
          id="name"
          className="control"
          value={form.name}
          onChange={(event) => handleNameChange(event)}
          style={{
            border:  form.hasError ? '1px solid red' : '',
          }}
        />

        <label htmlFor="reason">причина обращения</label>
        <select
          name=""
          id="reason"
          className={'control'}
          value={form.reason}
          onChange={(e) => setForm((prev)=>({
            ...prev,
            reason: e.target.value,
          }))}
        >
          <option value="error">Ошибка</option>
          <option value="help">Нужна помощь</option>
          <option value="suggest">Предложение</option>
        </select>

        <pre style={{marginBottom: '20px'}}>
          name: {form.name}
          <br/>
          reason: {form.reason}
        </pre>

        <Button disabled={form.hasError} isActive={!form.hasError}>Отправить</Button>

        <hr style={{margin: '20px 0'}}/>

        <StateVsRef/>
      </form>

      <MyComponent></MyComponent>
    </section>
  )
}