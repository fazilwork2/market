export {};

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email?: string;
        role?: string;
      };
    }
  }
}

export interface CartItem {
  user_id: number;
  product_id: number;
  quantity: number;
}


export type pages<T> = {
  next?:{page:number,limit:number} 
  prev?:{page:number,limit:number} 
 result:T[]
 totalPage?:number
}