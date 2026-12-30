import {useState,useEffect} from 'react';
import {readNotes} from '../lib/notes';
export function useNotes(id) {
  const [attempt,setAttempt] = useState(0);
  const [state,setState] = useState({loading:true});
  useEffect(() => {
    let active = true;
    readNotes(id).then(data => {
      if (active) setState({id,attempt,data});
    }).catch(error => {
      if (active) setState({id,attempt,error});
    });
    return () => { active = false; };
  },[id,attempt]);
  return {...(id === state.id && attempt === state.attempt ? state : {loading:true}),
    retry:() => setAttempt(n => n+1)};
}
