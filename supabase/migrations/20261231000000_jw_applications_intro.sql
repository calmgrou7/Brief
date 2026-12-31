-- 정우회: 가입 신청서에 '사업 소개' 추가 (회원 정보 수정 화면과 같은 항목으로 신청)
alter table public.jw_applications add column if not exists intro text not null default '';
