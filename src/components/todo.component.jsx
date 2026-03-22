import '../assets/style/tasklist.css';
import PriorityScale from './priorityScale.component.jsx';
import DoneButton from './doneButton.component.jsx';
import { useState } from 'react';

/** 
Composant Todo : affiche les tâches en cours
tasks : la liste des tâches à afficher (filtrée)
tacheFaire : toutes les tâches à faire 
setTacheFaire : fonction pour mettre à jour les tâches à faire
tacheFait : les tâches déjà terminées
*/
const Todo = ({ tasks, tacheFaire, setTacheFaire, tacheFait, setTacheFait}) => {
  const [searchTerm, setSearchTerm] = useState(''); //etat pour stocker ce que l'on écrit dans le input

  //Pour filtrer les tache en fonction de la description
  const filteredTasks = tasks.filter(task =>
    task.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
// Calcule le nombre total et la durée totale des tâches en cours
  const totalTaches = tacheFaire.length;
  const dureeTotale = tacheFaire.reduce((total, task) => total + task.duration, 0);

  //fonction pour l'affichage d'une tache
  const tache = (task) => {

    return (
      <div key={task.id} className="tasklist">
        <h4>Tâche {task.id}</h4>
        <p>Durée : {task.duration} minutes</p>
        <p>Priorité : {task.priority}</p>
        <p>{task.description}</p>
        <PriorityScale 
          priority={task.priority} 
          id={task.id} 
          setTacheFaire={setTacheFaire} 
          tasks={tasks} 
        />
    
        <DoneButton
        taskId={task.id}
        tacheFaire={tacheFaire}
        setTacheFaire={setTacheFaire}
        tacheFait={tacheFait}
        setTacheFait={setTacheFait}
      />
      
      </div>
    );
  };
  return (
    <div className="tasklist">
      <h3>Tâches en cours</h3>
      <p>Il y'a {totalTaches} taches à faire pour une durée de {dureeTotale} min </p>
      <input
        type="text"
        placeholder="filtre"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} 
        className="tasklist"
      />
      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => tache(task))
      ) : (
        <p>Aucune tâche ne correspond à votre recherche.</p> 
      )} 


    </div>
  );
};

export default Todo;
