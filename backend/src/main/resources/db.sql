create schema if not exists money_tracker;

create table money_tracker.ref_transaction_type (id bigint primary key, value varchar(10), default_option boolean);

insert into money_tracker.ref_transaction_type values (0, 'Income', true);
insert into money_tracker.ref_transaction_type values (1, 'Expense', true);
insert into money_tracker.ref_transaction_type values (2, 'Both', false);