import React,{useState} from 'react';
import {useNavigate,useParams,Link} from 'react-router-dom';
import {useNotes} from '../hooks/useNotes';
import {saveNote,removeNote} from '../lib/notes';
import {Heading,Action,Panel,Notice,Empty,DataView,NoteCard,Field} from '../components/UI';

export function Home() {
  return <><Heading label="AI 올인원 교육 과정">실습 노트</Heading><p className="intro">오늘 실행한 명령과 확인한 결과를 한 곳에 기록하세요.</p><Action to="/notes/new">첫 기록 작성</Action> <Link to="/notes">내 기록 보기</Link></>;
}
export function List() {
  const state = useNotes();
  const [search,setSearch] = useState('');
  return <><Heading label="학습 기록">내 노트</Heading><label>제목 검색<input type="search" value={search} onChange={e=>setSearch(e.target.value)}/></label>
    <DataView state={state}>{notes=>{
      const matches=notes.filter(n=>n.title.toLowerCase().includes(search.trim().toLowerCase()));
      return matches.length ? matches.map(n=><NoteCard key={n.id} note={n}/>) :
        <Empty>{notes.length ? '검색 결과가 없습니다.' : '아직 기록이 없습니다.'} <Link to="/notes/new">새 기록 작성</Link></Empty>;
    }}</DataView></>;
}
export function Detail() {
  const {id}=useParams();
  const state=useNotes(id);
  const navigate=useNavigate();
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function erase() {
    if (!window.confirm('이 실습 기록을 삭제할까요?')) return;
    setBusy(true); setError('');
    try { await removeNote(id); navigate('/notes',{replace:true}); }
    catch(e) { setError(e.message); setBusy(false); }
  }
  return <DataView state={state}>{note=><><Heading label="실습 상세">{note.title}</Heading><Panel><article>{note.body}</article></Panel>
    <Action to={'/notes/'+id+'/edit'}>수정</Action> <button disabled={busy} onClick={erase}>{busy?'삭제 중…':'삭제'}</button>{error && <Notice>{error}</Notice>}</>}</DataView>;
}
function Form({note}) {
  const navigate=useNavigate();
  const [title,setTitle]=useState(note?.title ?? '');
  const [body,setBody]=useState(note?.body ?? '');
  const [checked,setChecked]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  async function submit(e) {
    e.preventDefault(); setChecked(true);
    if (!title.trim() || !body.trim() || busy) return;
    setBusy(true); setError('');
    try { const saved=await saveNote(note?.id,{title:title.trim(),body:body.trim()}); navigate('/notes/'+saved.id,{replace:true}); }
    catch(e) { setError(e.message); setBusy(false); }
  }
  return <><Heading label="학습 기록">{note?'노트 수정':'새 노트'}</Heading><form noValidate onSubmit={submit}><fieldset disabled={busy}>
    <Field label="실습 제목" max={120} value={title} onChange={setTitle} error={checked && !title.trim() && '제목을 입력하세요.'}/>
    <Field label="실행 내용과 확인한 결과" long max={5000} value={body} onChange={setBody} error={checked && !body.trim() && '실습 내용을 입력하세요.'}/>
    <small>{body.length} / 5000자</small>{error && <Notice>{error}</Notice>}<p><button>{busy?'저장 중…':'노트 저장'}</button></p></fieldset></form></>;
}
export function NewNote() { return <Form/>; }
export function Edit() {
  const {id}=useParams();
  return <DataView state={useNotes(id)}>{note=><Form key={id} note={note}/>}</DataView>;
}
export function Missing() { return <><Heading label="404">페이지를 찾을 수 없습니다</Heading><Action to="/notes">내 노트로 이동</Action></>; }
