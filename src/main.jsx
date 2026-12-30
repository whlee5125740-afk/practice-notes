import React from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,NavLink,useLocation} from 'react-router-dom';
import {Home,List,Detail,NewNote,Edit,Missing} from './pages/Notes';
import './style.css';
function App() {
  const location=useLocation();
  return <><nav aria-label="주 메뉴"><strong>실습 노트</strong><NavLink to="/" end>홈</NavLink><NavLink to="/notes" end>내 노트</NavLink><NavLink to="/notes/new">새 기록</NavLink></nav>
    <main key={location.pathname}><Routes><Route path="/" element={<Home/>}/><Route path="/notes" element={<List/>}/><Route path="/notes/new" element={<NewNote/>}/><Route path="/notes/:id" element={<Detail/>}/><Route path="/notes/:id/edit" element={<Edit/>}/><Route path="*" element={<Missing/>}/></Routes></main></>;
}
createRoot(document.querySelector('#root')).render(<HashRouter><App/></HashRouter>);
