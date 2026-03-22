import { useState } from 'react';
import PriorityLevel from './priorityLevel.component.jsx';
import '../assets/style/priorityScale.css'
const PriorityScale = ({priority,id,setTacheFaire,tasks}) => {


  const modifPriority = (id, val) => {
    const updated = tasks.map ((task) =>
      task.id === id ? { ...task, priority: val } : task
    )
     // Trie les tâches par priorité décroissante
    const sorted =[...updated].sort((a,b) => b.priority -a.priority);
    setTacheFaire(sorted);

  } 
  //Pour les niveaux de priorité (tous cliquable) modifie la priorité à un niveau 
  
  return (
    <div className='scale'>
      <PriorityLevel key = {1} initial={priority >=1} onClick={() => modifPriority(id,1)}/>
      <PriorityLevel key = {2} initial={priority >=2} onClick={() => modifPriority(id,2)}/>
      <PriorityLevel key = {3} initial={priority >=3} onClick={() => modifPriority(id,3)}/>
      <PriorityLevel key = {4} initial={priority >=4} onClick={() => modifPriority(id,4)}/>
      <PriorityLevel key = {5} initial={priority >=5} onClick={() => modifPriority(id,5)}/>
      <PriorityLevel key = {6} initial={priority >=6} onClick={() => modifPriority(id,6)}/>
    </div>
  );
};

export default PriorityScale;
