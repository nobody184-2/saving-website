import { useState, useEffect } from 'react'
import axios from 'axios'

interface ListItem {
  id: number;
  title: string;
  url: string;
}

function App() {
  const [message, setMessage] = useState('')
  const [list, setList] = useState<ListItem[]>([])
  const [appear, setAppear] = useState(false)

  // 1. Define fetching logic
  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:8090/')
      setMessage(res.data.message)
    } catch (err) {
      console.error("Error fetching message:", err)
    }
  }

  const getList = async () => {
    try {
      const res = await axios.get('http://localhost:8090/list')
      setList(res.data)
    } catch (err) {
      console.error("Error fetching list:", err)
    }
  }

  // 2. Correct useEffect usage
  useEffect(() => {
    fetchData()
    getList()
  }, []) // Runs once on mount

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const data = {
      id: Date.now(), // Better than list.length for unique IDs
      title: formData.get('title') as string,
      url: formData.get('url') as string
    }

    try {
      await axios.post('http://localhost:8090/add', data)
      setAppear(false) // Close form after success
      getList()       // Refresh list
    } catch (err) {
      console.error("Error adding item:", err)
    }
  }
  function testdelete(id: number) {
    const newlist = list.filter(o => o.id !== id)
    setList(newlist)
    axios.delete(`http://localhost:8090/delete/${id}`)
      .then(() => {
        console.log("Item deleted successfully")
      })
      .catch(err => {
        console.error("Error deleting item:", err)
      })
  }
  return (
    <>
      <div className='header-row'>
        <button onClick={() => setAppear(true)}>+</button>
        <p className='title'>{message}</p>
      </div>
      
      {appear && (
        <form className='input' onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter URL" className='inputbar' name='url' required />
          <input type="text" placeholder="Enter Title" className='inputbar' name='title' required />
          
          {/* Note: Submit button triggers onSubmit, Cancel button just closes the form */}
          <button className='submitbtn' type='submit'>Submit</button>
          <button 
            className='cancelbtn' 
            type='button' 
            onClick={() => setAppear(false)}
          >
            Cancel
          </button>
        </form>
      )}
      <div className="list-container">
        {list.map(o => (
          <div key={o.id} className="list-item">
            <a href={o.url} target="_blank" rel="noopener noreferrer">
              {o.title}
            </a>
            <button className='delete' onClick={() => testdelete(o.id)}>delete</button>
          </div>
        ))}
      </div>
    </>
  )
}
export default App