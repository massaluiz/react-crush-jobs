import Navbar from './components/navBars/Navbar.jsx'
import Hero from './components/heros/Hero.jsx'
import HomeCards from './components/home/HomeCards.jsx'
import JobsListing from './components/lists/JobsListing.jsx'
import ViewAllJobs from './components/general/ViewAllJobs.jsx'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <HomeCards />
      <JobsListing />
      <ViewAllJobs />
    </>
  )
}
export default App