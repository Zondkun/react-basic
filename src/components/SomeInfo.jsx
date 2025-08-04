import {ways} from "../data.js";
import WayToTeach from "./WayToTeach.jsx";

export default function SomeInfo() {
  return (
    <section>
      <h3>Какая-то инфа</h3>
      <ul>
        {ways.map((way) => {
          return <WayToTeach key={way.title} {...way} />
        })}
      </ul>
    </section>
  )
}