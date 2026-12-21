-- =====================================================================
-- 정우회: 회원 로그인 유지 기간 30일 → 180일 + 사용할 때마다 자동 연장
--   · 새로 로그인하면 180일짜리 로그인 토큰을 발급
--   · 앱(사이트)을 열 때마다 jw_member_touch()가 남은 기간을 다시 180일로 늘림
--     (하루 한 번만 갱신해 DB 쓰기를 줄임)
--   · 180일 동안 한 번도 안 연 기기만 다시 로그인
-- 기존 회원 데이터는 바꾸거나 지우지 않습니다.
-- =====================================================================

-- 1) 로그인 함수: 발급 기간만 30일 → 180일로 바꾼다 (나머지 내용은 그대로)
do $$
declare def text;
begin
  select pg_get_functiondef('public.jw_member_login(uuid,text)'::regprocedure) into def;
  if position('interval ''30 days''' in def) > 0 then
    execute replace(def, 'interval ''30 days''', 'interval ''180 days''');
  end if;
end $$;

-- 2) 사용할 때마다 연장: 현재 로그인 토큰의 만료일을 지금부터 180일로
create or replace function public.jw_member_touch() returns void language plpgsql volatile security definer
  set search_path = '' as $$
declare v text;
begin
  begin v := current_setting('request.headers', true)::json ->> 'x-jw-member';
  exception when others then return; end;
  if v is null or length(v) < 20 then return; end if;
  update public.jw_member_sessions
     set expires_at = now() + interval '180 days'
   where token_hash = encode(extensions.digest(v, 'sha256'), 'hex')
     and expires_at > now()
     and expires_at < now() + interval '179 days';
end $$;
revoke all on function public.jw_member_touch() from public;
grant execute on function public.jw_member_touch() to anon, authenticated;
