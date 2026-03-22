import tasks from '../data/tasksData.js';
import '../assets/style/taskApp.css';
import AddTask from './addTask.component.jsx';
import Done from './done.component.jsx';
import Todo from './todo.component.jsx';
import { use, useEffect, useState } from 'react';



const App = () => {

  const [tacheFaire,setTacheFaire] =useState([]);

  const [tacheFait,setTacheFait] = useState([])


  const handleAddTask = (newTask) => {
    setTacheFaire([...tacheFaire, newTask]); 
  };

  //fonction qui gère toutes les taches importées avec une priorité à 1 
  useEffect(() => {
    const taskAvecPriorite = tasks.map(
      task => ({ ...task, priority: 1 })
    );
    setTacheFaire(taskAvecPriorite);
  }, []);
  
  return (  
    <div className = "taskApp" >
    
      <AddTask onAddTask={handleAddTask}/>
      <Todo
      tasks = {tacheFaire}  
      setTacheFaire={setTacheFaire} 
      tacheFaire={tacheFaire} 
      tacheFait={tacheFait}
      setTacheFait={setTacheFait}  


      />
      <Done
      tacheFait={tacheFait}
      setTacheFait={setTacheFait}/>
    </div>
  )

}

export default App;
