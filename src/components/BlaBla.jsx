import Button from "./Button/Button.jsx";
import {differences} from "../data.js";
import {useState} from "react";


export default function BlaBla() {
  const [content, setContent] = useState()
  const handleClick = (text) => {
    setContent(text)
  }
  return (
    <section>
      <h3>bla-bla-bla</h3>
      <Button
        isActive={content==='way'}
        onClick={() => handleClick('way')}
      >
        1
      </Button>
      <Button
        isActive={content==='easy'}
        onClick={() => handleClick('easy')}
      >
        2
      </Button>
      <Button
        isActive={content==='program'}
        onClick={() => handleClick('program')}
      >
        3
      </Button>
      { !content && <p>Нажми на одну из кнопок выше</p>}
      { content && <p>{differences[content]}</p>}
    </section>
  )
}