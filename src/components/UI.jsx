import React from 'react';
import {Link} from 'react-router-dom';
export function Heading({label,children}) {
  return <header><small>{label}</small><h1>{children}</h1></header>;
}
export function Action({to,children}) {
  return <Link className="action" to={to}>{children}</Link>;
}
export function Panel({children}) { return <section className="panel">{children}</section>; }
export function Notice({children}) { return <p role="alert" className="error">{children}</p>; }
export function Empty({children}) { return <Panel><p>{children}</p></Panel>; }
export function DataView({state,children}) {
  if (state.loading) return <p role="status">기록을 불러오는 중…</p>;
  if (state.error) return <Panel><Notice>{state.error.message}</Notice><button onClick={state.retry}>다시 시도</button></Panel>;
  if (state.data == null) return <Empty>이 기록을 찾을 수 없습니다.</Empty>;
  return children(state.data);
}
export function NoteCard({note}) {
  return <Link className="card" to={'/notes/'+note.id}><small>{new Date(note.created_at).toLocaleDateString('ko-KR')}</small><h2>{note.title}</h2><p>{note.body.slice(0,120)}</p></Link>;
}
export function Field({label,value,onChange,long=false,max,error}) {
  const Tag = long ? 'textarea' : 'input';
  return <label>{label}<Tag value={value} onChange={e=>onChange(e.target.value)} maxLength={max} required aria-invalid={!!error}/>{error && <span className="error">{error}</span>}</label>;
}
