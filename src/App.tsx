import { profile } from '@/content/profile'

function App() {
  return (
    <main className="mx-auto flex max-w-container-max flex-col gap-6 px-gutter py-section">
      <span className="text-label text-text-label">{profile.role}</span>
      <h1 className="text-display">
        {profile.headline.lead} <span className="font-extrabold text-text-accent">{profile.headline.highlight}</span>
      </h1>
      <p className="max-w-content text-body text-text-body">{profile.summary}</p>
    </main>
  )
}

export default App
