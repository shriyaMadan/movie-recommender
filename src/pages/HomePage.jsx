import { useState } from 'react'
import MoodButtons from '../components/MoodButtons'
import SearchBar from '../components/SearchBar'
import SectionHeader from '../components/SectionHeader'
import StateMessage from '../components/StateMessage'
import { MOOD_OPTIONS } from '../constants/moods'

function HomePage() {
  const [query, setQuery] = useState('')
  const [activeMood, setActiveMood] = useState('')

  const handleSearchSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <section className="rounded-3xl border border-slate-700/70 bg-slate-900/70 p-6 shadow-2xl backdrop-blur md:p-10">
        <SectionHeader
          title="CineMood Recommender"
          subtitle="Hackathon-ready structure complete. Next, we’ll wire TMDb search, details, and recommendations."
        />

        <div className="mt-6 space-y-5">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onSubmit={handleSearchSubmit}
          />

          <MoodButtons
            moods={MOOD_OPTIONS}
            activeMood={activeMood}
            onSelectMood={setActiveMood}
          />

          <StateMessage
            title="Step 1 & 2 ready"
            message="Project scaffold, Tailwind setup, .env template, and modular folder structure are in place."
          />
        </div>
      </section>
    </main>
  )
}

export default HomePage
