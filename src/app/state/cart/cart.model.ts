export interface CartStructure {
    id:number,
    companyId?:number,
    name:string,
    price:number,
    quantity:number,
    productId?:number,
    imagePath?:string
}

export interface CartStorage {
    items:CartStructure[],
    total:number
}