export interface IUsers{
    id: number,
    username: string,
    first_name: string,
    last_name: string,
    full_name: string,
    patronymic_name: string,
    is_active: boolean,
    role: number,
    can_change_password: boolean,
    begin_date: string,
    end_date: string
}