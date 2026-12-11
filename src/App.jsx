// const { Fragment } = require("react")
import { Fragment } from 'react'
import './App.css'

// import our component
import Notes from './components/Notes/Notes'
import Counter from './components/Counter/Counter'
import Welcome from './components/Welcome/Welcome'

function App() {

let [studentNames, setStudentNames] = useState(["Adam", "Jackson", "Rachel", "Andrew", "Jaunita"])


	// return === render
	return (
		<>
			{/* mount our component */}
			<Notes />
			<Counter />
			<Welcome studentNames={studentNames} />
		</>
	)
}

export default App

