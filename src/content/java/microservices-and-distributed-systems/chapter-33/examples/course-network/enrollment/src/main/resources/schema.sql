create table capacity(course_id bigint primary key, remaining int not null check (remaining >= 0));
insert into capacity values (1, 1), (2, 2);
create table booking(
  request_id uuid primary key, course_id bigint not null, title varchar(80) not null
);
create table outbox(
  event_id uuid primary key, kind varchar(40) not null, course_id bigint not null
);
