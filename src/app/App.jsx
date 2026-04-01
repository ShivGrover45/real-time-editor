import './App.css'
import { Editor } from '@monaco-editor/react'
const App = () => {
  return (
    <main className='h-screen w-full bg-gray-900 flex gap-4 p-2' >
      <aside className='h-full w-1/4 bg-gray-700 rounded-lg'></aside>
      <section className='w-3/4 bg-neutral-600 rounded-lg'>
      <Editor height="100%" defaultLanguage='javascript' defaultValue='//some content' theme='vs-dark'/>
      </section>
      
    </main>
  )
}

export default App