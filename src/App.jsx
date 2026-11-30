import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Courses from './components/Courses.jsx'
import Reserve from './components/Reserve.jsx'
import Footer from './components/Footer.jsx'
import { courses } from './data.js'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Courses courses={courses} />
        <Reserve courses={courses} />
      </main>
      <Footer />
    </>
  )
}
