import Header from './components/Header'
import SomeInfo from "./components/SomeInfo.jsx";
import BlaBla from "./components/BlaBla.jsx";
import Intro from "./components/Intro.jsx";
import TabsSection from "./components/TabsSection.jsx";
import FeedbackSection from "./components/FeedbackSection.jsx";
import {useState} from "react";
import EffectSection from "./components/EffectSection.jsx";

export default function App() {
  const [tab, setTab] = useState('effect')
  return (
    <div>
      <Header/>
      <h1>Hello everynyan I wish I were a beard</h1>
      <main>
        <Intro/>
        <TabsSection active={tab} onChange={setTab}/>
        {tab === 'main' &&
          <>
            <SomeInfo/>
            <BlaBla/>
          </>
        }
        {tab === 'feedback' && <FeedbackSection/>}
        {tab === 'effect' && <EffectSection/>}
      </main>
    </div>
  )
}
