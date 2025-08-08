import argon2 from 'argon2';

export const hashedPass= async (pass:string) : Promise<string> =>{
    return await argon2.hash(pass);
}

export const comparePass= async (plain:string, hashed:string): Promise<boolean>=>{
    return await argon2.verify(hashed,plain);
}