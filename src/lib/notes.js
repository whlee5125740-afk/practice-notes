import {createClient} from '@supabase/supabase-js';

let client;
let signingIn;
async function table() {
  const {VITE_SUPABASE_URL:url, VITE_SUPABASE_PUBLISHABLE_KEY:key} = import.meta.env;
  if (!url || !key) throw Error('Supabase 연결 설정이 필요합니다. README의 환경변수 단계를 확인하세요.');
  client ??= createClient(url,key);
  const {data,error} = await client.auth.getSession();
  if (error) throw error;
  if (!data.session) {
    signingIn ??= client.auth.signInAnonymously().finally(() => { signingIn = null; });
    const login = await signingIn;
    if (login.error) throw login.error;
  }
  return client.from('notes');
}
async function result(request) {
  const {data,error} = await request;
  if (error) throw error;
  return data;
}
export async function readNotes(id) {
  const query = (await table()).select('id,title,body,created_at');
  return result(id ? query.eq('id',id).maybeSingle() : query.order('created_at',{ascending:false}));
}
export async function saveNote(id, fields) {
  const notes = await table();
  const request = id ? notes.update(fields).eq('id',id) : notes.insert(fields);
  return result(request.select('id').single());
}
export async function removeNote(id) {
  return result((await table()).delete().eq('id',id).select('id').single());
}
