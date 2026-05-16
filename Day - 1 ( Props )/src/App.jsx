import Card from './components/Card'
import data from './data/data'

const App = () => {
  return (
    <div className='min-h-screen w-full bg-black p-4 gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-center justify-center'>
      {data.map((item) => {
        return <Card key={item.id} data={item} />
      })}
    </div>
  )
}

export default App