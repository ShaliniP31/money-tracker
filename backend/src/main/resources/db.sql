create schema if not exists money_tracker;

create table money_tracker.ref_transaction_type (ttype_id int, ttype_val varchar(10), ttype_opt boolean);

insert into money_tracker.ref_transaction_type values (0, 'Income', true);
insert into money_tracker.ref_transaction_type values (1, 'Expense', true);
insert into money_tracker.ref_transaction_type values (2, 'Both', false);