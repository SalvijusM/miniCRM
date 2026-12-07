export interface Contact{
    name:string;
    surname:string;
    position:string;
    phone:string;
}

export interface Company{
    id:string|null;
    name:string;
    code:string;
    vat_code:string;
    address:string;
    email:string;
    phone:string;
    contacts:Contact[];
}
