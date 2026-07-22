export function saveData<T>(key:string, data:T){

    localStorage.setItem(
        key,
        JSON.stringify(data)
    )

}


export function getData<T>(key:string):T | null{

    const data = localStorage.getItem(key)

    if(!data){
        return null
    }

    return JSON.parse(data)

}


export function removeData(key:string){

    localStorage.removeItem(key)

}