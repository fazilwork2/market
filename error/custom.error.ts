export class customError extends Error {
    status:any;
    errors:any;
    constructor(status: any, message: string | undefined, errors: never[]){
        super(message)
        this.status = status
        this.errors =errors
    }

    static badrequest(status: any,message: any,errors = []){
        return new customError(status,message,errors=[])
    }


    static unuthoriz(message: any,errors = []){
        return new customError(401,message,errors=[])
    }

}